import { describe } from 'vitest';
import { selectionSort } from '../../src/algorithms/selectionSort.js';
import {
  runCorrectnessMatrix,
  defaultCompareSanity,
} from '../_shared/correctness.js';

describe('selectionSort — correctness', () => {
  runCorrectnessMatrix('selectionSort', selectionSort);
  defaultCompareSanity();
});
