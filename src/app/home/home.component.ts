import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MoviesdataService } from '../services/moviesdata.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
    standalone: false
})
export class HomeComponent implements OnInit {
  movie: any;
  movieData: any;

  constructor(
    private moviesDataService: MoviesdataService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.getmovie();
  }

  getmovie(){
    this.moviesDataService.getmoviesdata().subscribe((res: any) => {
      this.movieData = res.data;
      console.log(this.movieData);
    });
  }

  goToHome() {
    this.router.navigate(['home']);
  }
}
