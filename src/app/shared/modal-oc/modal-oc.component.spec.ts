import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalOcComponent } from './modal-oc.component';

describe('ModalOcComponent', () => {
  let component: ModalOcComponent;
  let fixture: ComponentFixture<ModalOcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalOcComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalOcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
