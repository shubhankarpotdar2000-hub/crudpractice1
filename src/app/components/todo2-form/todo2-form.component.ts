import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/consts/todo';

@Component({
  selector: 'app-todo2-form',
  templateUrl: './todo2-form.component.html',
  styleUrls: ['./todo2-form.component.scss']
})
export class Todo2FormComponent implements OnInit , OnChanges{
@ViewChild('todoForm2')todoForm2 !: NgForm
@Output()emitAddtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
@Input()editInfo !: Itodo;
@Output()emitUpdateobj: EventEmitter<Itodo> = new EventEmitter<Itodo>();

isInEditMode:boolean = false;
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editInfo']['currentValue']){
      this.isInEditMode=true;
      this.todoForm2.form.patchValue(changes['editInfo']['currentValue'])
    }
  }

  onAdd(){
    if(this.todoForm2.valid){
      let addobj : Itodo ={
        ...this.todoForm2.value,
        todoId : Date.now().toString()
      }
     
      this.emitAddtodo.emit(addobj)
      
       this.todoForm2.reset()
    }
  }

  onUpdate(){
    if(this.todoForm2.valid){
      let UPDATED_OBJ : Itodo = {
        ...this.todoForm2.value,
        todoId: this.editInfo.todoId
      }

      this.todoForm2.reset()
      this.isInEditMode=false;
      this.emitUpdateobj.emit(UPDATED_OBJ)
    }
  }

}
