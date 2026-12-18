import { Component, computed, inject, signal } from '@angular/core';

import { TokenizerService } from '../../../core/services/tokenizer.service';

@Component({
  selector: 'app-token-visualizer',
  imports: [],
  templateUrl: './token-visualizer.html',
  styleUrl: './token-visualizer.css',
})
export class TokenVisualizer {
  protected readonly tokenizer = inject(TokenizerService);

  /** Index of the token under the mouse, for the tooltip line. */
  protected readonly hovered = signal<number | null>(null);
  protected readonly hoveredToken = computed(() => {
    const i = this.hovered();
    return i === null ? null : (this.tokenizer.tokens()[i] ?? null);
  });

  /** Five background colours, cycled so neighbouring tokens look different. */
  protected colorClass(index: number): string {
    return `c${index % 5}`;
  }

  /** Make spaces, tabs and line breaks visible. */
  protected display(text: string): string {
    return text.replace(/ /g, '·').replace(/\t/g, '→').replace(/\r?\n/g, '↵\n');
  }
}
