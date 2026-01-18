import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from 'src/app/consts/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input()todoInfo!: Array<Itodo>
  constructor() { }

  ngOnInit(): void {
  }

}
