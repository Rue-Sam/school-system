import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConNotesComponent } from './con-notes.component';

describe('ConNotesComponent', () => {
  let component: ConNotesComponent;
  let fixture: ComponentFixture<ConNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConNotesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
