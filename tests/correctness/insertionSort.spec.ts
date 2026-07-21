import { describe } from 'vitest';
import { insertionSort } from '../../src/algorithms/insertionSort.js';
import {
  runCorrectnessMatrix,
  defaultCompareSanity,
} from '../_shared/correctness.js';

describe('insertionSort — correctness', () => {
  runCorrectnessMatrix('insertionSort', insertionSort);
  defaultCompareSanity();
});
