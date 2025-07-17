import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IepaddComponent } from './iepadd.component';

describe('IepaddComponent', () => {
  let component: IepaddComponent;
  let fixture: ComponentFixture<IepaddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IepaddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IepaddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
