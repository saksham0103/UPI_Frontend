import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserTranfer } from './user-transfer';

describe('UserTranfer', () => {
  let component: UserTranfer;
  let fixture: ComponentFixture<UserTranfer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserTranfer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserTranfer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
