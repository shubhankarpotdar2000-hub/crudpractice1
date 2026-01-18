import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todo4DashboardComponent } from './todo4-dashboard.component';

describe('Todo4DashboardComponent', () => {
  let component: Todo4DashboardComponent;
  let fixture: ComponentFixture<Todo4DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todo4DashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todo4DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
