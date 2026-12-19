import { Component, inject } from '@angular/core';

import { ReplyLength } from '../../../core/models/tokenize.model';
import { MAX_REPLY_WORDS, TokenizerService } from '../../../core/services/tokenizer.service';

@Component({
  selector: 'app-prompt-input',
  imports: [],
  templateUrl: './prompt-input.html',
  styleUrl: './prompt-input.css',
})
export class PromptInput {
  protected readonly tokenizer = inject(TokenizerService);

  protected readonly examples = [
    'Counting tokens helps developers keep prompts small.',
    'Tokenization is the process of splitting text into tokens.',
    'नमस्ते! Emoji work too 🎉',
  ];

  protected readonly maxWords = MAX_REPLY_WORDS;

  protected readonly replyLengths: { value: ReplyLength; label: string }[] = [
    { value: 'short', label: 'Short (~40 words)' },
    { value: 'medium', label: 'Medium (~225 words)' },
    { value: 'long', label: 'Long (~750 words)' },
    { value: 'custom', label: 'Custom' },
  ];

  protected onReplyLength(event: Event): void {
    this.tokenizer.replyLength.set((event.target as HTMLSelectElement).value as ReplyLength);
  }

  protected onCustomWords(event: Event): void {
    this.tokenizer.setCustomWords((event.target as HTMLInputElement).valueAsNumber);
  }

  /** On leaving the box, show the value actually used (it may have been limited). */
  protected syncCustomWords(event: Event): void {
    (event.target as HTMLInputElement).value = String(this.tokenizer.customWords());
  }

  protected onInput(event: Event): void {
    this.tokenizer.setText((event.target as HTMLTextAreaElement).value);
  }

  protected useExample(text: string): void {
    this.tokenizer.setText(text);
  }

  protected count(): void {
    this.tokenizer.count();
  }

  protected clear(): void {
    this.tokenizer.clear();
  }
}
