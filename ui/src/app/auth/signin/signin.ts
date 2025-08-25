import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {signinInterface} from '../../interface/auth.interface';
import {FormsModule} from '@angular/forms';
import {Auth} from '../../services/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signin',
  imports: [
    RouterLink,
    FormsModule
  ],
  templateUrl: './signin.html',
  styleUrl: './signin.scss'
})
export class Signin {
  form: signinInterface = {
    email: '',
    password: ''
  }

  constructor(private authService: Auth, private router: Router) {
  }

  signIn() {
    this.authService.signIn(this.form).subscribe({
      next: (res) => this.router.navigate(['/']),
      error: (e: any) => {
        console.error(e.message)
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
          icon: "error",
          title: "Invalid credentials"
        });
      }
    })
  }
}
