import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/consts/todo';
import { todoData } from 'src/app/models/todo';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  todoArr : Array<Itodo> = todoData;

}
