import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../consts/todo';

@Component({
  selector: 'app-todo1-list',
  templateUrl: './todo1-list.component.html',
  styleUrls: ['./todo1-list.component.scss']
})
export class Todo1ListComponent implements OnInit {
@Input()todoInfo !: Array<Itodo>
@Output()emitremovetodo: EventEmitter<Itodo>= new EventEmitter<Itodo>();
@Output() emitedittodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemove(b : Itodo){
    this.emitremovetodo.emit(b)
  }

  ontodoedit(todo: Itodo){
    this.emitedittodo.emit(todo)
  }

}
