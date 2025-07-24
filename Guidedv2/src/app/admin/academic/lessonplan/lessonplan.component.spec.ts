import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LessonplanComponent } from './lessonplan.component';

describe('LessonplanComponent', () => {
  let component: LessonplanComponent;
  let fixture: ComponentFixture<LessonplanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LessonplanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LessonplanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
