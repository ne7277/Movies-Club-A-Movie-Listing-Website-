import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormGroup } from '@angular/forms';


@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    standalone: false
})

export class LoginComponent implements OnInit {
  
  

  username:string = "";
  password:string = "";
  errorMsg = "";

  constructor(private auth: AuthService, private router: Router) {}
  
  ngOnInit(): void {
    this.router.events.subscribe(()=>{
      
    })
  }
  
  
  login() {
    this.username = "nehal";
    this.password = "2580";
    localStorage.setItem("token", this.username && this.password)
    
    if (this.username.trim().length === 0) {
      this.errorMsg = "Username is Required";
    } else if (this.password.trim().length === 0) {
      this.errorMsg = "Password is Required";
    } else {
      this.errorMsg = "";
      let res = this.auth.login(this.username, this.password);
      if (res === 200){
        this.router.navigate(['home'])
      }
      if (res === 403){
        this.errorMsg = "Invalid Credentials, Try Again"
      }
    }
  };
  goToHome(){
    this.router.navigate(['home']);
  }
  
  goToSignup(){
    this.router.navigate(['signup']);
  }
  
}
