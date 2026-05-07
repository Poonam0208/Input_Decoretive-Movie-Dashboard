import { Component, OnInit } from '@angular/core';
import { Imovies } from '../../models/movie';
import { movieArray } from '../../const/movie';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {

  movieArr : Array<Imovies> = []
  constructor() { }

  ngOnInit(): void {
    //Api Call Movie Data 
    this.movieArr = movieArray
  }

  TrackByMovieId(index : number , movie : Imovies){
    return movie.id
  }
}
