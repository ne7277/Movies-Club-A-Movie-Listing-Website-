import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { MovieComponent } from './movie/movie.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { SignupComponent } from './signup/signup.component';
import { Axios } from 'axios';
import { MoviesdataService } from './services/moviesdata.service';

@NgModule({ declarations: [
        AppComponent,
        LoginComponent,
        HomeComponent,
        HeaderComponent,
        MovieComponent,
        SignupComponent,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule], providers: [MoviesdataService, provideHttpClient(withInterceptorsFromDi())] })
export class AppModule {  }
