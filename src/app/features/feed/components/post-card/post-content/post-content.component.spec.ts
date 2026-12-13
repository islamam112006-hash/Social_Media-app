import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders, createTestPost } from '../../../../../testing/test-helpers';

import { PostContentComponent } from './post-content.component';

describe('PostContentComponent', () => {
  let component: PostContentComponent;
  let fixture: ComponentFixture<PostContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostContentComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostContentComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('post', createTestPost());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
