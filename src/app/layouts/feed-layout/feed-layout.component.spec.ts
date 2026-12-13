import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders } from '../../testing/test-helpers';

import { FeedLayoutComponent } from './feed-layout.component';

describe('FeedLayoutComponent', () => {
  let component: FeedLayoutComponent;
  let fixture: ComponentFixture<FeedLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedLayoutComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeedLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
