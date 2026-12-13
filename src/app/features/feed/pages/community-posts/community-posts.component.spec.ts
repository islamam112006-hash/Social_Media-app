import { ComponentFixture, TestBed } from '@angular/core/testing';
import { appTestProviders } from '../../../../testing/test-helpers';

import { CommunityPostsComponent } from './community-posts.component';

describe('CommunityPostsComponent', () => {
  let component: CommunityPostsComponent;
  let fixture: ComponentFixture<CommunityPostsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunityPostsComponent],
      providers: appTestProviders,
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunityPostsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
