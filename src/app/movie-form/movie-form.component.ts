import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Imovie } from '../consts/movie';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit, OnChanges {
@ViewChild('movieForm')movieForm!: NgForm
isInEditMode : boolean = false;
@Output() emitaddmovieobj: EventEmitter<Imovie> = new EventEmitter<Imovie>();
@Input() medit !: Imovie
@Output()emitupdateMovie : EventEmitter<Imovie> = new EventEmitter<Imovie>();
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['medit']['currentValue']){
      this.isInEditMode=true;
      this.movieForm.form.patchValue(changes['medit']['currentValue'])
    }
    

  }

  onmovieAdd(){
    if(this.movieForm.valid){
      let movieObj:Imovie = {
        ...this.movieForm.value,
        id: Date.now().toString()
      }
      this.emitaddmovieobj.emit(movieObj)
    }
  }

  updateMovie(){
    if(this.movieForm.valid){
      let updateObj : Imovie = {
        ...this.movieForm.value,
        id: this.medit.id
      }
      this.emitupdateMovie.emit(updateObj)
      this.isInEditMode=false
      this.movieForm.reset()
    }
  }

}
