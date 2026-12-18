import { Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import { TokenizerService } from '../../../core/services/tokenizer.service';

@Component({
  selector: 'app-token-id-list',
  imports: [],
  templateUrl: './token-id-list.html',
  styleUrl: './token-id-list.css',
})
export class TokenIdList {
  protected readonly tokenizer = inject(TokenizerService);

  protected readonly idsText = computed(() => `[${this.tokenizer.ids().join(', ')}]`);
  protected readonly copied = signal(false);

  /** Decode check: send the ids back to the API and show the text it rebuilds. */
  protected readonly decoded = signal<string | null>(null);
  protected readonly decodeError = signal<string | null>(null);

  protected async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.idsText());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  protected decode(): void {
    this.decodeError.set(null);
    this.tokenizer.decode(this.tokenizer.ids()).subscribe({
      next: (text) => this.decoded.set(text),
      error: (err: HttpErrorResponse) => {
        this.decoded.set(null);
        this.decodeError.set(this.tokenizer.describe(err));
      },
    });
  }
}
