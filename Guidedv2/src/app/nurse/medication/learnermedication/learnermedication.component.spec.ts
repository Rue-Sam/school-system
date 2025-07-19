import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnermedicationComponent } from './learnermedication.component';

describe('LearnermedicationComponent', () => {
  let component: LearnermedicationComponent;
  let fixture: ComponentFixture<LearnermedicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearnermedicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearnermedicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
