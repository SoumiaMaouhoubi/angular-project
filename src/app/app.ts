import { Component, signal } from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [
    NgOptimizedImage,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('practice-angular');

  profile : string = "Software Engineer";
  age :  number = 22;
  imageLogo : string ='../../public/profile.png';
  welcomeMessage :string = "Welcome, enjoy this app that we built for you";
  theme : string = "dark";
  profilePhotoUrl : string = 'assets/images/profile.png';
  profileImageUrl  = signal('assets/images/profile.png');
  firstName: string = "Soumia";

  changeTheme() {
    this.theme = this.theme === 'dark'? 'light' : 'dark';
  }

  name : string = "Soumia";
  email : string = "soumi@gmail.com";
}
