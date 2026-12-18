import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, map } from 'rxjs';

import { DecodeApiResponse, TokenizeApiResponse, TokenizeResponse } from '../models/tokenize.model';

import { environment } from '../../../environments/environment';

/** Base URL of the MyConsoleApp Web API (set per build in src/environments). */
export const TOKENIZER_API_URL = environment.apiUrl;

/**
 * Talks to the MyConsoleApp tokenizer API and holds the current result as signals,
 * so every tokenizer component reads from the same place.
 */
@Injectable({ providedIn: 'root' })
export class TokenizerService {
  private readonly http = inject(HttpClient);

  readonly text = signal('');
  readonly result = signal<TokenizeResponse | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly tokens = computed(() => this.result()?.tokens ?? []);
  readonly ids = computed(() => this.tokens().map((t) => t.id));

  /** Update the prompt text only; nothing is sent until count() is called. */
  setText(text: string): void {
    this.text.set(text);
  }

  /** Send the current text to the API and store the result (Count button). */
  count(): void {
    const text = this.text();
    if (!text.trim()) {
      this.error.set('Please enter some text first.');
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.tokenize(text).subscribe({
      next: (result) => {
        this.result.set(result);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.result.set(null);
        this.error.set(this.describe(err));
        this.loading.set(false);
      },
    });
  }

  /** Empty the text box and all results (Clear button). */
  clear(): void {
    this.text.set('');
    this.result.set(null);
    this.error.set(null);
  }

  /** POST /api/tokenizer/tokenize */
  tokenize(text: string): Observable<TokenizeResponse> {
    return this.http.post<TokenizeApiResponse>(`${TOKENIZER_API_URL}/tokenize`, { text }).pipe(
      map((res) => ({
        tokens: res.ids.map((id, i) => ({ id, text: res.tokens[i] })),
        count: res.tokenCount,
        characters: res.characters,
        words: res.words,
      })),
    );
  }

  /** POST /api/tokenizer/decode */
  decode(ids: number[]): Observable<string> {
    return this.http
      .post<DecodeApiResponse>(`${TOKENIZER_API_URL}/decode`, { ids })
      .pipe(map((res) => res.text));
  }

  describe(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return `Cannot reach the tokenizer API at ${TOKENIZER_API_URL}.`;
    }
    return err.error?.error ?? `Request failed (${err.status}).`;
  }
}
