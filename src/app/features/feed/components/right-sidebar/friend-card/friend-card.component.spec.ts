import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders, createTestSuggestedUser } from '../../../../../testing/test-helpers';

import { FriendCardComponent } from './friend-card.component';

describe('FriendCardComponent', () => {
  let component: FriendCardComponent;
  let fixture: ComponentFixture<FriendCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FriendCardComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(FriendCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('suggestedUser', createTestSuggestedUser());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
