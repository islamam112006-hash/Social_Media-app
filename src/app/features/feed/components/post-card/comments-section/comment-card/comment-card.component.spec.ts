import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders, createTestComment } from '../../../../../../testing/test-helpers';

import { CommentCardComponent } from './comment-card.component';

describe('CommentCardComponent', () => {
  let component: CommentCardComponent;
  let fixture: ComponentFixture<CommentCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommentCardComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommentCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('comment', createTestComment());
    fixture.componentRef.setInput('postId', 'post-1');
    fixture.componentRef.setInput('currentUserId', 'user-1');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
