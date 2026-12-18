import { Component, inject } from '@angular/core';

import { TokenizerService } from '../../../core/services/tokenizer.service';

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
