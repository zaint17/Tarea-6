import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartRoutes } from './smart-routes';

describe('SmartRoutes', () => {
  let component: SmartRoutes;
  let fixture: ComponentFixture<SmartRoutes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmartRoutes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartRoutes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
