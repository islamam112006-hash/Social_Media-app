import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders, createTestPost } from '../../../../../testing/test-helpers';

import { PostHeaderComponent } from './post-header.component';

describe('PostHeaderComponent', () => {
  let component: PostHeaderComponent;
  let fixture: ComponentFixture<PostHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostHeaderComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostHeaderComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('post', createTestPost());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
