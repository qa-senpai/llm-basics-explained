import { Tiktoken } from 'js-tiktoken/lite';
import o200k_base from 'js-tiktoken/ranks/o200k_base';

const tokenizer = new Tiktoken(
  // NOTE: o200k_base is the tokenizer for GPT-4o
  o200k_base,
);

const input = 'Hello world war 3';
const tokens = tokenizer.encode(input);

console.log('Content length in characters:', input.length);
console.log(`Number of tokens:`, tokens.length);
console.dir(tokens, {
  depth: null,
  maxArrayLength: 20,
});

const decoded = tokenizer.decode(tokens);
console.log('After decoding:', decoded);
