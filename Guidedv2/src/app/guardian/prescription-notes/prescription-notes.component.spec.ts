import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescriptionNotesComponent } from './prescription-notes.component';

describe('PrescriptionNotesComponent', () => {
  let component: PrescriptionNotesComponent;
  let fixture: ComponentFixture<PrescriptionNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrescriptionNotesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrescriptionNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
