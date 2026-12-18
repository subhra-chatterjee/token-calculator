import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { TokenStats } from './token-stats';

describe('TokenStats', () => {
  let component: TokenStats;
  let fixture: ComponentFixture<TokenStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenStats],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(TokenStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
