import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Caravene } from './caravene';

describe('Caravene', () => {
  let component: Caravene;
  let fixture: ComponentFixture<Caravene>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Caravene]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Caravene);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
