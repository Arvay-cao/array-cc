import { describe } from 'vitest';
import { quickSort } from '../../src/algorithms/quickSort.js';
import {
  runCorrectnessMatrix,
  defaultCompareSanity,
} from '../_shared/correctness.js';

describe('quickSort (hoare, default) — correctness', () => {
  runCorrectnessMatrix('quickSort:hoare', (arr, opts) =>
    quickSort(arr, { ...opts, partition: 'hoare' }),
  );
  defaultCompareSanity();
});

describe('quickSort (lomuto) — correctness', () => {
  runCorrectnessMatrix('quickSort:lomuto', (arr, opts) =>
    quickSort(arr, { ...opts, partition: 'lomuto' }),
  );
  defaultCompareSanity();
});
