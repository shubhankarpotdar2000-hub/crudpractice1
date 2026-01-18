import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Imovie } from '../consts/movie';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent implements OnInit {
  @Input()mInfo !: Array<Imovie>
  @Output() emitremoveId: EventEmitter<Imovie> = new EventEmitter<Imovie>();
  @Output() emiteditId: EventEmitter<Imovie> = new EventEmitter<Imovie>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemovemovie(rid: Imovie){
    this.emitremoveId.emit(rid)
  }

  onEditMovie(editid: Imovie){
    this.emiteditId.emit(editid)
    
  }

}
