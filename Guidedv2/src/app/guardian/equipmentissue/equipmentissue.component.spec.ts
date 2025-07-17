import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentissueComponent } from './equipmentissue.component';

describe('EquipmentissueComponent', () => {
  let component: EquipmentissueComponent;
  let fixture: ComponentFixture<EquipmentissueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EquipmentissueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipmentissueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
