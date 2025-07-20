import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentConditionReportComponent } from './equipment-condition-report.component';

describe('EquipmentConditionReportComponent', () => {
  let component: EquipmentConditionReportComponent;
  let fixture: ComponentFixture<EquipmentConditionReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EquipmentConditionReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EquipmentConditionReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
