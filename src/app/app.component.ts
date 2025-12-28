import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
// import { MoviesDataService } from './services/movies-data.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent {
  title = 'Movies Club';
  constructor(private _authService: AuthService,) {
    
  }
}
