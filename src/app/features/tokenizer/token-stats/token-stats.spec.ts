import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { TokenizerService } from '../../../core/services/tokenizer.service';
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

  it('shows input, estimated output and total, and follows the reply length', async () => {
    const service = TestBed.inject(TokenizerService);
    const values = () =>
      Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.value'))
        .slice(0, 3)
        .map((el) => el.textContent?.trim());

    expect(values()).toEqual(['0', '–', '–']);

    service.result.set({ tokens: [], count: 6, characters: 19, words: 4 });
    await fixture.whenStable();
    expect(values()).toEqual(['6', '~300', '~306']);

    service.replyLength.set('long');
    await fixture.whenStable();
    expect(values()).toEqual(['6', '~1,000', '~1,006']);
  });
});
