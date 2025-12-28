import { Injectable, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MoviesdataService implements OnInit {
  constructor(private http: HttpClient) {}

  ngOnInit() {}

  getmoviesdata() {
    let headers = new HttpHeaders({
      'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
      'x-rapidapi-key': 'bb2b36f7eemsh42ef595200a620ep1ec270jsn552f8d000b24',
    });
    return this.http
      .get<any>(
        'https://imdb-top-100-movies.p.rapidapi.com/',
        { headers: headers }
      );
  }
}
