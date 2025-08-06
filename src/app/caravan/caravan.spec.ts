import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Caravan } from './caravan';

describe('Caravan', () => {
  let component: Caravan;
  let fixture: ComponentFixture<Caravan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Caravan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Caravan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
