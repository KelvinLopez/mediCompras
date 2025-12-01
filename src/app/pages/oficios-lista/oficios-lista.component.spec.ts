import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OficiosListaComponent } from './oficios-lista.component';

describe('OficiosListaComponent', () => {
  let component: OficiosListaComponent;
  let fixture: ComponentFixture<OficiosListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OficiosListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OficiosListaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
