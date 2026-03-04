import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Publica } from './publica';

describe('Publica', () => {
  let component: Publica;
  let fixture: ComponentFixture<Publica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Publica],
    }).compileComponents();

    fixture = TestBed.createComponent(Publica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
