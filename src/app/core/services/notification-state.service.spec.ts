import { TestBed } from '@angular/core/testing';
import { appTestProviders } from '../../testing/test-helpers';

import { NotificationStateService } from './notification-state.service';

describe('NotificationStateService', () => {
  let service: NotificationStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: appTestProviders });
    service = TestBed.inject(NotificationStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
