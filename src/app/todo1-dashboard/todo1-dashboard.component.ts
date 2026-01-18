import { Component, OnInit } from '@angular/core';
import { Itodo } from '../consts/todo';
import { todoData } from '../models/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo1-dashboard',
  templateUrl: './todo1-dashboard.component.html',
  styleUrls: ['./todo1-dashboard.component.scss']
})
export class Todo1DashboardComponent implements OnInit {
  edittodorefrance !: Itodo
  constructor(
     private _snackBar:MatSnackBar 
  ) { }

  ngOnInit(): void {
  }
  todoArr1 : Array<Itodo> = todoData;

  getaddtodo(a : Itodo){
    this.todoArr1.unshift(a);
    this._snackBar.open(`The todoItem with id${a.todoId} is added successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    })
  }

  getRemovetodoid(h : Itodo){
    let getIndex = this.todoArr1.findIndex(t => t.todoId == h.todoId)
    this.todoArr1.splice(getIndex, 1)
    this._snackBar.open(`The todoItem with id ${h.todoId} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    })
  }

  getEdittodoId(todoR:Itodo){
    this.edittodorefrance = todoR
  }

  getupdatedtodoobj(updateo : Itodo){
    let UPDATE_OBJ = this.todoArr1.findIndex(a =>a.todoId === updateo.todoId)
    this.todoArr1[UPDATE_OBJ] = updateo

    this._snackBar.open(`The todoItem with id ${updateo.todoId} is Updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
    
  }

}
