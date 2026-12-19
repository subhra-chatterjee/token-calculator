import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { TOKENIZER_API_URL, TokenizerService } from './tokenizer.service';

describe('TokenizerService', () => {
  let service: TokenizerService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TokenizerService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('maps the API response to tokens', () => {
    let tokens: { id: number; text: string }[] = [];
    service.tokenize('Hi there').subscribe((r) => (tokens = r.tokens));

    const req = http.expectOne(`${TOKENIZER_API_URL}/tokenize`);
    expect(req.request.body).toEqual({ text: 'Hi there' });
    req.flush({ tokens: ['Hi', ' there'], ids: [300, 301], characters: 8, words: 2, tokenCount: 2 });

    expect(tokens).toEqual([
      { id: 300, text: 'Hi' },
      { id: 301, text: ' there' },
    ]);
  });

  it('only calls the API when count() is called, and clear() resets', () => {
    service.setText('Hello');
    http.expectNone(`${TOKENIZER_API_URL}/tokenize`);

    service.count();
    http
      .expectOne(`${TOKENIZER_API_URL}/tokenize`)
      .flush({ tokens: ['Hello'], ids: [290], characters: 5, words: 1, tokenCount: 1 });
    expect(service.result()?.count).toBe(1);

    service.clear();
    expect(service.text()).toBe('');
    expect(service.result()).toBeNull();
  });

  it('estimates output tokens from the reply length', () => {
    expect(service.outputTokens()).toBe(300);
    service.replyLength.set('short');
    expect(service.outputTokens()).toBe(50);

    service.replyLength.set('custom');
    service.setCustomWords(200);
    expect(service.outputTokens()).toBe(260);
    service.setCustomWords(NaN);
    expect(service.outputTokens()).toBe(0);
    service.setCustomWords(-5);
    expect(service.customWords()).toBe(0);
    service.setCustomWords(999_999_999);
    expect(service.customWords()).toBe(100_000);
  });
});
