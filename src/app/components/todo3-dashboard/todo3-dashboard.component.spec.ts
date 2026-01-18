import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todo3DashboardComponent } from './todo3-dashboard.component';

describe('Todo3DashboardComponent', () => {
  let component: Todo3DashboardComponent;
  let fixture: ComponentFixture<Todo3DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todo3DashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todo3DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
