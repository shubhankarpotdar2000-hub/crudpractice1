import { Component, OnInit } from '@angular/core';
import { Imovie } from '../consts/movie';
import { movieArray } from '../models/movie';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
   movieEdit !:Imovie;
  constructor(
    private _snackbar:MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  movieInfo: Array<Imovie> = movieArray;

  getaddMovie(m:Imovie){
    this.movieInfo.unshift(m)
    this._snackbar.open(`The moviecard with id ${m.id} is added successfully`,'close',{
      horizontalPosition:'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getRemovedMovie(cut : Imovie){
    let getIndex = this.movieInfo.findIndex(m=>m.id == cut.id)
    this.movieInfo.splice(getIndex, 1)
    this._snackbar.open(`The moviecard with id ${cut.id} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getEditMovie(id:Imovie){
    this.movieEdit = id;
  }

  updatedMovie(i:Imovie){
    let UPDATE = this.movieInfo.findIndex(u => u.id === i.id)
    this.movieInfo[UPDATE] = i;
    this._snackbar.open(`The moviecard with id ${i.id} is updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }
}
