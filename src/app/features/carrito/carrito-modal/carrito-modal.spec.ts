import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarritoModal } from './carrito-modal';

describe('CarritoModal', () => {
  let component: CarritoModal;
  let fixture: ComponentFixture<CarritoModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarritoModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarritoModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
