import { Component, OnInit } from '@angular/core';
import { Itodo } from '../consts/todo';
import { todoData } from '../models/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo4-dashboard',
  templateUrl: './todo4-dashboard.component.html',
  styleUrls: ['./todo4-dashboard.component.scss']
})
export class Todo4DashboardComponent implements OnInit {
  idforedit !:Itodo
  constructor(
    private _snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  todoArr4: Array<Itodo> = todoData;

  getAddtodo(ad:Itodo){
    this.todoArr4.unshift(ad);
    this._snackbar.open(`The todo Item with id ${ad.todoId} is added successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getremovetodoId(id: Itodo){
    let getIndex = this.todoArr4.findIndex(t=>t.todoId == id.todoId)
    this.todoArr4.splice(getIndex, 1)
    this._snackbar.open(`The todoitem with Id ${id.todoId} is removed successfully`, 'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getEditId(id: Itodo){
    this.idforedit = id
  }

  getUpdatetodoId(upId: Itodo){
    let Upobj = this.todoArr4.findIndex(u => u.todoId === upId.todoId)
    this.todoArr4[Upobj] = upId
    this._snackbar.open(`The todoItem with id ${upId.todoId} is updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }
}
