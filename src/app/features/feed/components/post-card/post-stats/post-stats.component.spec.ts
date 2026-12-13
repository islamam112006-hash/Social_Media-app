import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders, createTestPost } from '../../../../../testing/test-helpers';

import { PostStatsComponent } from './post-stats.component';

describe('PostStatsComponent', () => {
  let component: PostStatsComponent;
  let fixture: ComponentFixture<PostStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostStatsComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostStatsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('post', createTestPost());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
