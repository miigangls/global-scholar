import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScholarshipDetailPage } from './scholarship-detail.page';

describe('ScholarshipDetailPage', () => {
  let component: ScholarshipDetailPage;
  let fixture: ComponentFixture<ScholarshipDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ScholarshipDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
