import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from 'src/app/consts/todo';
import { todoData } from 'src/app/models/todo';

@Component({
  selector: 'app-todo2-dashboard',
  templateUrl: './todo2-dashboard.component.html',
  styleUrls: ['./todo2-dashboard.component.scss']
})
export class Todo2DashboardComponent implements OnInit {

  constructor(
    private _snackbar: MatSnackBar
  ) { }

  objofedit !: Itodo;

  ngOnInit(): void {
  }

  todoArr2 : Array<Itodo> = todoData;

  getAddtodoObj(ad : Itodo){
    this.todoArr2.push(ad);
    this._snackbar.open(`The todoItem with id ${ad.todoId} is added successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getRemoveId(rid : Itodo){
    let getIndex = this.todoArr2.findIndex(t => t.todoId == rid.todoId)
    this.todoArr2.splice(getIndex, 1)
    this._snackbar.open(`The todoitem with id${rid.todoId} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    })
  }

  getEditobj(edit : Itodo){
    this.objofedit = edit
  }

  getUpdatedobjform(updateobj : Itodo){
    let upobj = this.todoArr2.findIndex(t =>t.todoId === updateobj.todoId)
    this.todoArr2[upobj]= updateobj;
    this._snackbar.open(`The todoItem with id ${updateobj.todoId} is updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    })
  }


}
