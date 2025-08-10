
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPage implements OnInit {
  username = '';
  password = '';
  rememberMe = false;
  errorMessage = '';
  private storageInstance!: Storage;
  submitted = false;
  showPassword = false;

  constructor(
    private router: Router,
    private storage: Storage,
    private alertCtrl: AlertController
  ) {

  }

  async ngOnInit() {

    const savedUsername = await this.storageInstance.get('username');
    const savedPassword = await this.storageInstance.get('password');

    if (savedUsername && savedPassword) {
      this.username = savedUsername;
      this.password = savedPassword;
      this.rememberMe = true;
    }
  }
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }


  async login(form: any) {
    this.submitted = true;

    console.log('i added for checking');
    
    this.errorMessage = '';
    const user = this.username.trim();
    const pass = this.password.trim();

    if (!user && !pass) {
      this.errorMessage = 'Please enter both username and password.';
      return;
    }

    if (!user) {
      this.errorMessage = 'Please enter your username.';
      return;
    }

    if (!pass) {
      this.errorMessage = 'Please enter your password.';
      return;
    }

    if (user !== 'user' || pass !== 'pass123') {
      this.errorMessage = 'Invalid username or password.';
      return;
    }



    if (this.rememberMe) {
      debugger;
      await this.storageInstance?.set('username', user);
      await this.storageInstance?.set('password', pass);
    } else {
      await this.storageInstance?.remove('username');
      await this.storageInstance?.remove('password');
    }


    if (this.router.url !== '/book-list') {
      this.router.navigate(['/book-list']);
    }
  }



}
