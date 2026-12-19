import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';

import { TokenizerService } from '../../../core/services/tokenizer.service';

@Component({
  selector: 'app-token-stats',
  imports: [DecimalPipe],
  templateUrl: './token-stats.html',
  styleUrl: './token-stats.css',
})
export class TokenStats {
  private readonly tokenizer = inject(TokenizerService);

  protected readonly tokens = computed(() => this.tokenizer.result()?.count ?? 0);
  /** Output and total are estimates, shown only once a prompt has been counted. */
  protected readonly outputTokens = computed(() =>
    this.tokenizer.result() ? this.tokenizer.outputTokens() : null,
  );
  protected readonly totalTokens = computed(() => {
    const output = this.outputTokens();
    return output === null ? null : this.tokens() + output;
  });
  protected readonly characters = computed(() => this.tokenizer.result()?.characters ?? 0);
  protected readonly words = computed(() => this.tokenizer.result()?.words ?? 0);
  protected readonly charsPerToken = computed(() =>
    this.tokens() ? this.characters() / this.tokens() : 0,
  );
}
