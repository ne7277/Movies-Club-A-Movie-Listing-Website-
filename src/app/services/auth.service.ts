import { Injectable } from '@angular/core';
import { HomeComponent } from '../home/home.component';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _router: Router, http:HttpClient,) { }

  login(uname: string, pword: string) {
    if (uname === 'nehal' && pword === '2580'){
      return 200;
    }else if (uname === 'manish' && pword === '1234'){
      return 200;
    }
    else{
      return 403;
    }
  }

  logout(){
    this._router.navigate(['login'])
  }
  

}

