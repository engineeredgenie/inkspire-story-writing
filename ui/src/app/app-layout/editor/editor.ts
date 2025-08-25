import {Component, OnInit} from '@angular/core';
import { QuillModule } from 'ngx-quill'
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {debounceTime} from 'rxjs';
import {ActivatedRoute} from '@angular/router';
import {Story} from '../../services/story';

@Component({
  selector: 'app-editor',
  imports: [QuillModule, ReactiveFormsModule],
  templateUrl: './editor.html',
  styleUrl: './editor.scss'
})
export class Editor implements OnInit {
  editorControl: FormControl = new FormControl('');
  storyId: string = '';

  constructor(private route: ActivatedRoute, private storyService: Story) {
    route.params.subscribe({
      next: (res: any) => {
        if (res.storyId) {
          this.storyId = res.storyId;
          this.fetchStory();
        }
      }
    })
  }

  ngOnInit() {
    this.editorControl.valueChanges
      .pipe(
        debounceTime(600)
      )
      .subscribe((content: string) => {
      this.storyService.saveStory(this.storyId, {content}).subscribe((res: any) => {
        console.log(res)
      })
    })
  }

  fetchStory() {
    this.storyService.fetchStory(this.storyId).subscribe({
      next: (res: any) => {
        console.log(res)
        this.editorControl.setValue(res.content)
      },
      error: (e: any) => {
        console.error(e.message)
      }
    })
  }
}
