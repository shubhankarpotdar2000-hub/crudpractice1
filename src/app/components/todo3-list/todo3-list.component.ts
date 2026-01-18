import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from 'src/app/consts/todo';

@Component({
  selector: 'app-todo3-list',
  templateUrl: './todo3-list.component.html',
  styleUrls: ['./todo3-list.component.scss']
})
export class Todo3ListComponent implements OnInit {
  @Input()todoInfo1 !: Array<Itodo> ;
  @Output()emitremovetodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output()emitedittodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemovetodo(todo: Itodo){
    this.emitremovetodo.emit(todo)
  }

  onEdittodo(edittodo: Itodo){
    this.emitedittodo.emit(edittodo)
  }

  trackById(index: number , todo: Itodo){
  return todo.todoId
}

}
