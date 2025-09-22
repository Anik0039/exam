import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../core/services/authService';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-login',
  imports: [RouterModule, MatCardModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private authService = inject(AuthService); 

  login(role: 'admin' | 'manager') {
    this.authService.loginAs(role); 
  }

}
