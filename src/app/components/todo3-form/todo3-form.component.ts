import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/consts/todo';

@Component({
  selector: 'app-todo3-form',
  templateUrl: './todo3-form.component.html',
  styleUrls: ['./todo3-form.component.scss']
})
export class Todo3FormComponent implements OnInit,OnChanges {
  @ViewChild('todoForm3')todoForm3 !: NgForm
  isInEditMode:boolean = false;
  @Output()emitAdddata: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Input()edit !: Itodo
  @Output()emitUpdateid: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['edit']['currentValue']){
      this.isInEditMode=true
      this.todoForm3.form.patchValue(changes['edit']['currentValue'])
    }
  }

  ontodoAdd1(){
    if(this.todoForm3.valid){
      let addobj1 : Itodo = {
        ...this.todoForm3.value,
        todoId: Date.now().toString()
      }
      this.todoForm3.reset()
      this.emitAdddata.emit(addobj1)
    }
  }

  onupdatetodo(){
    let updObj : Itodo ={
      ...this.todoForm3.value,
      todoId: this.edit.todoId
    }
    this.isInEditMode = false;
    this.emitUpdateid.emit(updObj)
    this.todoForm3.reset()
  }



}
