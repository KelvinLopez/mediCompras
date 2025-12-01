import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OficioProductosComponent } from './oficio-productos.component';

describe('OficioProductosComponent', () => {
  let component: OficioProductosComponent;
  let fixture: ComponentFixture<OficioProductosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OficioProductosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OficioProductosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
