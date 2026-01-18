import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodoDashboardComponent } from './components/todo-dashboard/todo-dashboard.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TodoFormComponent } from './components/todo-form/todo-form.component';
import { Todo1DashboardComponent } from './todo1-dashboard/todo1-dashboard.component';
import { Todo1FormComponent } from './todo1-form/todo1-form.component';
import { Todo1ListComponent } from './todo1-list/todo1-list.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { Todo2DashboardComponent } from './components/todo2-dashboard/todo2-dashboard.component';
import { Todo2FormComponent } from './components/todo2-form/todo2-form.component';
import { Todo2ListComponent } from './components/todo2-list/todo2-list.component';
import { Todo3DashboardComponent } from './components/todo3-dashboard/todo3-dashboard.component';
import { Todo3FormComponent } from './components/todo3-form/todo3-form.component';
import { Todo3ListComponent } from './components/todo3-list/todo3-list.component';
import { Todo4DashboardComponent } from './todo4-dashboard/todo4-dashboard.component';
import { Todo4FormComponent } from './todo4-form/todo4-form.component';
import { Todo4ListComponent } from './todo4-list/todo4-list.component';
import { MovieDashboardComponent } from './movie-dashboard/movie-dashboard.component';
import { MovieFormComponent } from './movie-form/movie-form.component';
import { MovieListComponent } from './movie-list/movie-list.component';
import {MatCardModule} from '@angular/material/card';


@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoListComponent,
    TodoFormComponent,
    Todo1DashboardComponent,
    Todo1FormComponent,
    Todo1ListComponent,
    Todo2DashboardComponent,
    Todo2FormComponent,
    Todo2ListComponent,
    Todo3DashboardComponent,
    Todo3FormComponent,
    Todo3ListComponent,
    Todo4DashboardComponent,
    Todo4FormComponent,
    Todo4ListComponent,
    MovieDashboardComponent,
    MovieFormComponent,
    MovieListComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatSnackBarModule,
    MatCardModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
