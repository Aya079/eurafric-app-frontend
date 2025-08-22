import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportCreateModalComponent } from './report-create-modal.component';

describe('ReportCreateModalComponent', () => {
  let component: ReportCreateModalComponent;
  let fixture: ComponentFixture<ReportCreateModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportCreateModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReportCreateModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
