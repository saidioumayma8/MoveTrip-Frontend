import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCaravan } from './add-caravane';

describe('AddCaravan', () => {
  let component: AddCaravan;
  let fixture: ComponentFixture<AddCaravan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddCaravan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCaravan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
