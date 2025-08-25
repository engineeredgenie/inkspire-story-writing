import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {Story} from '../../services/story';
import {Auth} from '../../services/auth';
import {StoryInterface} from '../../interface/story.interface';
import {CdkDragDrop, DragDropModule, moveItemInArray} from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
    DragDropModule
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar implements OnInit {
  storyList: any[] = [];

  constructor(
    private cdr: ChangeDetectorRef,
    private storyService: Story,
    private authService: Auth,
    private router: Router
    ) {
  }

  get pinnedStories() {
    return this.storyList.filter(story => story.pinned)
  }

  get unPinnedStories() {
    return this.storyList.filter(story => !story.pinned)
  }

  ngOnInit() {
    this.storyService.fetchStories().subscribe({
      next: (res: any) => {
        this.storyList = res;
        this.cdr.detectChanges();
      },
      error: (e: any) => {
        console.error(e.message)
      }
    })
  }

  async addStory() {
    const title = await this.storyService.fetchStoryTitle();
    if (title) {
       this.storyService.createStory(title).subscribe({
         next: (res: any) => {
           this.storyList.push(res);
           this.cdr.detectChanges();
           this.router.navigate(['/story/' + res._id])
         },
         error: (e: any) => console.error(e.message)
       })
    }
  }

  async editTitle(story: StoryInterface) {
    const title: string = await this.storyService.updateStoryTitle(story.title);
    if (title !== story.title) {
      this.storyService.saveStory(story._id, {title}).subscribe({
        next: (res: any) => {
          story.title = title;
          this.cdr.detectChanges();
          this.storyService.notify('success', 'Story title updated')
        },
        error: (e: any) => {
          console.log(e.message)
          this.storyService.notify('error', 'Unable to update story')
        }
      })
    }
  }

  async deleteStory(story: StoryInterface, idx: number) {
    const canDelete = await this.storyService.getDeleteStoryConsent(story.title);
    if (canDelete) {
      this.storyService.deleteStory(story._id).subscribe({
        next: (res: any) => {
          this.storyService.notify('success', 'Story delete')
          this.storyList.splice(idx, 1);
          this.cdr.detectChanges();
          this.router.navigate(['/'])
        },
        error: (e: any) => {
          console.log(e.message)
          this.storyService.notify('error', 'Unable to delete story')
        }
      })
    }
  }

  updatePin(story: StoryInterface) {
    const pinned: boolean = !story.pinned;
    this.storyService.saveStory(story._id, {pinned}).subscribe({
      next: (res: any) => {
        story.pinned = pinned;
        this.cdr.detectChanges();
      },
      error: (e: any) => {
        console.log(e.message)
        this.storyService.notify('error', `Unable to ${pinned ? 'Pin' : 'Unpin'} the story`)
      }
    })
  }

  drop(event: CdkDragDrop<StoryInterface[]>) {
    if (event.previousIndex === event.currentIndex) return;

    const unpinnedIdxs: number[] = [];
    this.storyList.forEach((s: StoryInterface, i: number) => {
      if (!s.pinned) {
        unpinnedIdxs.push(i);
      }
    })

    const from = unpinnedIdxs[event.previousIndex];
    const to = unpinnedIdxs[event.currentIndex];

    moveItemInArray(this.storyList, from, to);

    const reordered: string[] = this.unPinnedStories.map((s: StoryInterface, i: number) => (s._id))

    this.storyService.reorderStories(reordered).subscribe({
      next: (res: any) => console.log('Reordered')
    })
  }

  logout() {
    this.authService.logout();
  }
}
