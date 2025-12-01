import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OficioRegistroComponent } from './oficio-registro.component';

describe('OficioRegistroComponent', () => {
  let component: OficioRegistroComponent;
  let fixture: ComponentFixture<OficioRegistroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OficioRegistroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OficioRegistroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
