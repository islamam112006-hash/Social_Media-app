import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders, createTestPost } from '../../../../../testing/test-helpers';

import { PostActionsComponent } from './post-actions.component';

describe('PostActionsComponent', () => {
  let component: PostActionsComponent;
  let fixture: ComponentFixture<PostActionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostActionsComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostActionsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('post', createTestPost());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
