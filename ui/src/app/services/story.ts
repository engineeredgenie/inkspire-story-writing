import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'
import {HttpClient} from '@angular/common/http';
import { environment as env } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class Story {

  constructor(private http: HttpClient) {
  }

  async fetchStoryTitle() {
    const result = await Swal.fire({
      title: "Provide a title for your story",
      input: "text",
      inputPlaceholder: "My first story...",
      inputAttributes: {
        autocapitalize: "off",
        autocomplete: "off"
      },
      customClass: {
        title: '!text-stone-600 !text-2xl'
      },
      showCancelButton: true,
      confirmButtonText: "Create",
      showLoaderOnConfirm: true,
      preConfirm: async (title: string) => {
        if (!title.trim()) {
          return Swal.showValidationMessage("Title is required")
        }
        try {
          return title
        } catch (e: any) {
          console.error(e.message);
          Swal.showValidationMessage('Unable to create story')
        }
      },
      allowOutsideClick: () => !Swal.isLoading()
    })

    return result.isConfirmed ? result.value ?? null : null;
  }

  async updateStoryTitle(title: string) {
    const result = await Swal.fire({
      title: "Provide a title for your story",
      input: "text",
      inputValue: title,
      inputPlaceholder: "My first story...",
      inputAttributes: {
        autocapitalize: "off",
        autocomplete: "off"
      },
      customClass: {
        title: '!text-stone-600 !text-2xl'
      },
      showCancelButton: true,
      confirmButtonText: "Update",
      showLoaderOnConfirm: true,
      preConfirm: async (title: string) => {
        if (!title.trim()) {
          return Swal.showValidationMessage("Title is required")
        }
        try {
          return title
        } catch (e: any) {
          console.error(e.message);
          Swal.showValidationMessage('Unable to create story')
        }
      },
      allowOutsideClick: () => !Swal.isLoading()
    })

    return result.isConfirmed ? result.value ?? null : null;
  }

  createStory(title: string) {
    return this.http.post(env.story.create, {title});
  }

  fetchStories() {
    return this.http.get(env.story.list)
  }

  fetchStory(storyId: string) {
    return this.http.get(env.story.get + '/' + storyId)
  }

  saveStory(storyId: string, data: any) {
    return this.http.put(env.story.update + '/' + storyId, data)
  }

  async getDeleteStoryConsent(title: string) {
    return await Swal.fire({
      title: "Are you sure to delete the story?",
      text: title,
      showCancelButton: true,
      confirmButtonText: "Delete"
    }).then((result) => {
      return result.isConfirmed;
    })
  }

  deleteStory(id: string) {
    return this.http.delete(env.story.delete + '/' + id);
  }

  reorderStories(orderedIds: string[]) {
    return this.http.post(env.story.reorder, orderedIds)
  }

  notify(icon: "success" | "error" | "warning" | "info" | "question", message: string) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      }
    });
    Toast.fire({
      icon: icon,
      title: message
    });
  }
}
