import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaravanDetail } from './caravan-detail';

describe('CaravanDetail', () => {
  let component: CaravanDetail;
  let fixture: ComponentFixture<CaravanDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaravanDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaravanDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
