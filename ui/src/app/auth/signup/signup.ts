import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {Auth} from '../../services/auth';
import {signupInterface} from '../../interface/auth.interface';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signup',
  imports: [
    RouterLink,
    FormsModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {
  form: signupInterface = {
    name: '',
    email: '',
    password: ''
  }

  constructor(private authService: Auth, private router: Router) {
  }

  createAccount() {
    console.log(this.form)
    this.authService.createAccount(this.form).subscribe({
      next: (res) => {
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
          icon: "success",
          title: "Account has been created. You can now login."
        });
        setTimeout(() => this.router.navigate(['/auth/signin']), 3000);
      },
      error: (e: any) => console.error(e.message)
    })
  }
}
