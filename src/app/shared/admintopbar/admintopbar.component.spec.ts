import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmintopbarComponent } from './admintopbar.component';

describe('AdmintopbarComponent', () => {
  let component: AdmintopbarComponent;
  let fixture: ComponentFixture<AdmintopbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmintopbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmintopbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
