import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { LoginComponent } from '../login/login.component';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    standalone: false
})
export class HeaderComponent {
  
  constructor(private _authService: AuthService, private router: Router) {}

  ngOnInIt(): void{
    
  }
  
  goToHome(){
    this.router.navigate(['home']);
  }

  logout(){
    this._authService.logout();
  }


}