import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IepeditComponent } from './iepedit.component';

describe('IepeditComponent', () => {
  let component: IepeditComponent;
  let fixture: ComponentFixture<IepeditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IepeditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IepeditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
