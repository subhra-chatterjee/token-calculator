import { Component } from '@angular/core';

import { PromptInput } from './features/tokenizer/prompt-input/prompt-input';
import { TokenIdList } from './features/tokenizer/token-id-list/token-id-list';
import { TokenStats } from './features/tokenizer/token-stats/token-stats';
import { TokenVisualizer } from './features/tokenizer/token-visualizer/token-visualizer';

@Component({
  selector: 'app-root',
  imports: [PromptInput, TokenStats, TokenVisualizer, TokenIdList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
