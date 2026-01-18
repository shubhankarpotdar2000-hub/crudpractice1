import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../consts/todo';

@Component({
  selector: 'app-todo4-form',
  templateUrl: './todo4-form.component.html',
  styleUrls: ['./todo4-form.component.scss']
})
export class Todo4FormComponent implements OnInit, OnChanges {
  @ViewChild('todoForm4')todoForm4 !: NgForm
  isInEditMode:boolean = false;
  @Output() emitAddtodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Input()idedit !: Itodo
  @Output() emitUpdatetodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['idedit']['currentValue']){
      
    }
   
    this.todoForm4.form.patchValue(changes['idedit']['currentValue'])
     this.isInEditMode=true;
  }

  ontodoAdd(){
   if(this.todoForm4.valid){
    let addtodo: Itodo ={
      ...this.todoForm4.value,
      todoId: Date.now().toString()
    }
    this.todoForm4.reset()
    this.isInEditMode=false;
    this.emitAddtodo.emit(addtodo)
   }
  }

  onUpdatetodo(){
   if(this.todoForm4.valid){
    let UPD : Itodo = {
      ...this.todoForm4.value,
      todoId: this.idedit.todoId
    }
    this.isInEditMode=false;
    this.todoForm4.reset()
    this.emitUpdatetodo.emit(UPD)
   }
  }

}
