import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Caravane } from './caravane';

describe('Caravane', () => {
  let component: Caravane;
  let fixture: ComponentFixture<Caravane>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Caravane]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Caravane);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
