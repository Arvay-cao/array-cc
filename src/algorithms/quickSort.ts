import type { Comparator, SortOptions } from '../types.js';
import { resolveComparator } from '../utils/compare.js';
import { swap } from '../utils/swap.js';

/**
 * 快排分区策略。可注入以做 Lomuto / Hoare 对照基准。
 * - lomuto：单指针从左扫到右，把 pivot 换到正确位置。
 *   实现简单、易退化（已排序最坏 O(n²)），且**不稳定**。
 * - hoare：双指针对向扫描。swap 次数更少，常数更小，
 *   同样不稳定；分区后 pivot 未必落在分界点（落在某侧区间内）。
 */
export type PartitionStrategy = 'lomuto' | 'hoare';

/** 公开选项：快排专属配置。 */
export interface QuickSortOptions<T> extends SortOptions<T> {
  /** 分区策略，缺省 'hoare'（常数更小）。 */
  partition?: PartitionStrategy;
}

/**
 * 快速排序。
 *
 * - inPlace:true（缺省）：原地排序，返回同数组。
 * - inPlace:false：返回 arr.slice() 副本，输入不变。
 * - 经典朴素实现：pivot 取末元素（Lomuto）或取中点元素（Hoare），
 *   用于演示 worst case。P4 将引入「三数取中 / 三路分区 / 随机 pivot」
 *   等可注入策略，并配 Introsort 深度监控消除退化。
 * - ⚠️ 两种分区策略均不稳定。
 */
export function quickSort<T>(arr: T[], opts?: QuickSortOptions<T>): T[] {
  const compare = resolveComparator<T>(opts);
  const target = opts?.inPlace === false ? arr.slice() : arr;
  const strategy = opts?.partition ?? 'hoare';

  if (strategy === 'lomuto') {
    quickSortLomuto(target, 0, target.length - 1, compare);
  } else {
    quickSortHoare(target, 0, target.length - 1, compare);
  }
  return target;
}

/**
 * Lomuto 分区：pivot 取区间最右元素，单指针收敛，最终置 pivot 于分界。
 * 分区后 [lo..p-1] < pivot <= [p+1..hi]，再分别递归。
 */
function quickSortLomuto<T>(
  arr: T[],
  lo: number,
  hi: number,
  compare: Comparator<T>,
): void {
  if (lo >= hi) return;
  const p = partitionLomuto(arr, lo, hi, compare);
  quickSortLomuto(arr, lo, p - 1, compare);
  quickSortLomuto(arr, p + 1, hi, compare);
}

function partitionLomuto<T>(
  arr: T[],
  lo: number,
  hi: number,
  compare: Comparator<T>,
): number {
  const pivot = arr[hi] as T;
  let i = lo;
  for (let j = lo; j < hi; j++) {
    if (compare(arr[j] as T, pivot) < 0) {
      swap(arr, i, j);
      i++;
    }
  }
  swap(arr, i, hi);
  return i;
}

/**
 * Hoare 分区：双指针从两端对向，遇逆序即交换。
 * pivot 取中点元素（先与 lo 交换后用 Lomuto 式扫描亦可，这里用经典双指针）。
 * 注意 Hoare 分区后 pivot 不保证位于分界，故两侧递归区间分别为
 * [lo..p] 与 [p+1..hi]（含 p），保证原位收敛不丢元素。
 */
function quickSortHoare<T>(
  arr: T[],
  lo: number,
  hi: number,
  compare: Comparator<T>,
): void {
  if (lo >= hi) return;
  const p = partitionHoare(arr, lo, hi, compare);
  quickSortHoare(arr, lo, p, compare);
  quickSortHoare(arr, p + 1, hi, compare);
}

function partitionHoare<T>(
  arr: T[],
  lo: number,
  hi: number,
  compare: Comparator<T>,
): number {
  const pivot = arr[lo + ((hi - lo) >> 1)] as T;
  let i = lo - 1;
  let j = hi + 1;
  for (;;) {
    do {
      i++;
    } while (compare(arr[i] as T, pivot) < 0);
    do {
      j--;
    } while (compare(arr[j] as T, pivot) > 0);
    if (i >= j) return j;
    swap(arr, i, j);
  }
}
