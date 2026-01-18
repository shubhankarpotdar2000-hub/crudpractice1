import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from 'src/app/consts/todo';
import { todoData } from 'src/app/models/todo';

@Component({
  selector: 'app-todo3-dashboard',
  templateUrl: './todo3-dashboard.component.html',
  styleUrls: ['./todo3-dashboard.component.scss']
})
export class Todo3DashboardComponent implements OnInit {

  IdforEdit !: Itodo
  constructor(
    private _snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  todoArr3 : Array<Itodo> = todoData;


  getAddtodo1(data: Itodo){
    this.todoArr3.unshift(data);
    this._snackbar.open(`The todoItem with id ${data.todoId} is added successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getRemovetodoId(removeId : Itodo){
    let getIndex = this.todoArr3.findIndex(t =>t.todoId == removeId.todoId)
    this.todoArr3.splice(getIndex, 1)
    this._snackbar.open(`The todoItem with id ${removeId.todoId} is removed successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

  getEdittodoId(edId: Itodo){
    this.IdforEdit = edId
  }

  getupdatedata(updatedata: Itodo){
    let updatedOBJ = this.todoArr3.findIndex(t => t.todoId === updatedata.todoId)
    this.todoArr3[updatedOBJ] = updatedata
    this._snackbar.open(`The todoItem with id ${updatedata.todoId} is updated successfully`,'close',{
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }
}
