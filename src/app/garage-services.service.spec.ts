import { TestBed } from '@angular/core/testing';

import { GarageServicesService } from './garage-services.service';

describe('GarageServicesService', () => {
  let service: GarageServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GarageServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
