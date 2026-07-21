import type { SortOptions } from './types.js';
import { bubbleSort } from './algorithms/bubbleSort.js';

export type { Comparator, SortOptions, SortOrder } from './types.js';
export {
  defaultCompare,
  compareNumbers,
  ascending,
  descending,
  resolveComparator,
} from './utils/compare.js';
export { swap, xorSwap } from './utils/swap.js';
export { isSorted, assertSorted, sameMultiset } from './utils/isSorted.js';
export { bubbleSort } from './algorithms/bubbleSort.js';
export { insertionSort } from './algorithms/insertionSort.js';
export { selectionSort } from './algorithms/selectionSort.js';
export { mergeSort } from './algorithms/mergeSort.js';
export {
  quickSort,
  type PartitionStrategy,
  type QuickSortOptions,
} from './algorithms/quickSort.js';

/**
 * 统一调度入口。
 *
 * P2 阶段：默认走 bubbleSort（仅为贯通管线）。
 * P3 起：按 opts.algorithm 显式派发至任意已实现算法。
 * P4 起：默认切换为 Introsort。
 */
export function sort<T>(arr: T[], opts?: SortOptions<T>): T[] {
  // TODO(p3): 按 opts.algorithm 派发；P4 默认切换到 Introsort。
  return bubbleSort(arr, opts);
}
