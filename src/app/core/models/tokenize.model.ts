/** One token as shown in the UI. */
export interface TokenInfo {
  id: number;
  text: string;
}

/** Result used by the components (built from the API response). */
export interface TokenizeResponse {
  tokens: TokenInfo[];
  count: number;
  characters: number;
  words: number;
}

/** Expected length of the model's reply, chosen by the user. */
export type ReplyLength = 'short' | 'medium' | 'long' | 'custom';

/** Raw shape returned by POST /api/tokenizer/tokenize (MyConsoleApp). */
export interface TokenizeApiResponse {
  tokens: string[];
  ids: number[];
  characters: number;
  words: number;
  tokenCount: number;
}

/** Raw shape returned by POST /api/tokenizer/decode (MyConsoleApp). */
export interface DecodeApiResponse {
  text: string;
}
