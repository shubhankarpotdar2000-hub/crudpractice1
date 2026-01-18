import { Component, EventEmitter, InjectOptions, Input, OnInit, Output } from '@angular/core';
import { Itodo } from 'src/app/consts/todo';

@Component({
  selector: 'app-todo2-list',
  templateUrl: './todo2-list.component.html',
  styleUrls: ['./todo2-list.component.scss']
})
export class Todo2ListComponent implements OnInit {
  @Input()todoInfo!: Array<Itodo>
  @Output() emitRemoveid: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emiteditobj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  constructor() { }

  ngOnInit(): void {
  }

  onRemove(remove:Itodo){
    this.emitRemoveid.emit(remove)
  }

  onEdit(sh: Itodo){
    this.emiteditobj.emit(sh)
    
  }

}
