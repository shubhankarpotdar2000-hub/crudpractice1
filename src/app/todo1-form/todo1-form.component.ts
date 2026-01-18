import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../consts/todo';

@Component({
  selector: 'app-todo1-form',
  templateUrl: './todo1-form.component.html',
  styleUrls: ['./todo1-form.component.scss']
})
export class Todo1FormComponent implements OnInit, OnChanges {
isInEditMode: boolean = false;
@ViewChild('todoForm')todoForm !: NgForm
@Output()emitaddtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
@Input()editobj !: Itodo;
@Output()emitUpdateobj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editobj']['currentValue']){
      this.isInEditMode=true;
      this.todoForm.form.patchValue(changes['editobj']['currentValue'])
    }
  }

  ontodoAdd(){
    if(this.todoForm.valid){
      let todoObj: Itodo = {
        ...this.todoForm.value,
        todoId: Date.now().toString()
      }
      this.isInEditMode= false;
      this.todoForm.reset();
      this.emitaddtodo.emit(todoObj)
    }
  }

  onupdatetodo(){
    if(this.todoForm.valid){
      let UPDATEOBJ : Itodo = {
        ...this.todoForm.value,
        todoId : this.editobj.todoId
      }
      this.isInEditMode=false;
      this.emitUpdateobj.emit(UPDATEOBJ)
      
      this.todoForm.reset()
    }
  }

}
