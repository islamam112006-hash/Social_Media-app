import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders, createTestSuggestedUser } from '../../../testing/test-helpers';

import { SuggestionCardComponent } from './suggestion-card.component';

describe('SuggestionCardComponent', () => {
  let component: SuggestionCardComponent;
  let fixture: ComponentFixture<SuggestionCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuggestionCardComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuggestionCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('friend', createTestSuggestedUser());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
