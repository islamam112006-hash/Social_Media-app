import { TestBed } from '@angular/core/testing';
import { appTestProviders } from '../../testing/test-helpers';

import { PostActionsService } from './post-actions.service';

describe('PostActionsService', () => {
  let service: PostActionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: appTestProviders });
    service = TestBed.inject(PostActionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
