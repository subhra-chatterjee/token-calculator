import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { TokenIdList } from './token-id-list';

describe('TokenIdList', () => {
  let component: TokenIdList;
  let fixture: ComponentFixture<TokenIdList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenIdList],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(TokenIdList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
