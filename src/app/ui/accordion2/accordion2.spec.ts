import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accordion2 } from './accordion2';

describe('Accordion2', () => {
  let component: Accordion2;
  let fixture: ComponentFixture<Accordion2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accordion2],
    }).compileComponents();

    fixture = TestBed.createComponent(Accordion2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
