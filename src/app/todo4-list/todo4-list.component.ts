import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../consts/todo';

@Component({
  selector: 'app-todo4-list',
  templateUrl: './todo4-list.component.html',
  styleUrls: ['./todo4-list.component.scss']
})
export class Todo4ListComponent implements OnInit {
@Input()todoInfo !:Array<Itodo>
@Output()emitremovetodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
@Output()emiteditId: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemovetodo(removetodo: Itodo){
    this.emitremovetodo.emit(removetodo)
  }

  onEditId(editId: Itodo){
    this.emiteditId.emit(editId)
    
  }

}
