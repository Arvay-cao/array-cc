import { describe } from 'vitest';
import { mergeSort } from '../../src/algorithms/mergeSort.js';
import {
  runCorrectnessMatrix,
  defaultCompareSanity,
} from '../_shared/correctness.js';

describe('mergeSort — correctness', () => {
  runCorrectnessMatrix('mergeSort', mergeSort);
  defaultCompareSanity();
});
