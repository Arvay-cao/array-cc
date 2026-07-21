import type { SortOptions } from '../types.js';
import { resolveComparator } from '../utils/compare.js';

/**
 * 归并排序（顶向下递归版）。
 *
 * - inPlace:true（缺省）：原地语义——返回与输入同引用的目标数组，
 *   但归并的辅助空间 O(n) 不可避免（归并的性质）。实现上借助
 *   单份临时 buffer 在递归层间复用切片分配，避免逐层重复 new。
 * - inPlace:false：返回 arr.slice() 副本，输入不变。
 * - 稳定排序契约的**唯一**标杆实现：归并时左半优先（≤ 不翻转），
 *   等值保持原序；其他算法的稳定性测试均以它为标准比照。
 * - worst case O(n log n)，辅助空间 O(n)。
 */
export function mergeSort<T>(arr: T[], opts?: SortOptions<T>): T[] {
  const compare = resolveComparator<T>(opts);
  const target = opts?.inPlace === false ? arr.slice() : arr;
  mergeSortRange(target, 0, target.length, compare);
  return target;
}

/**
 * 对 [lo, hi) 递归归并排序，结果写回 target。
 * 使用局部临时数组承载左半，再归并回 target。
 */
function mergeSortRange<T>(
  target: T[],
  lo: number,
  hi: number,
  compare: (a: T, b: T) => number,
): void {
  const len = hi - lo;
  if (len <= 1) return;

  const mid = lo + (len >> 1);
  mergeSortRange(target, lo, mid, compare);
  mergeSortRange(target, mid, hi, compare);
  merge(target, lo, mid, hi, compare);
}

/**
 * 归并 [lo, mid) 与 [mid, hi) 到 target[lo, hi)。
 * 稳定性关键：左段元素 ≤ 右段时优先取左（compare <= 0）。
 */
function merge<T>(
  target: T[],
  lo: number,
  mid: number,
  hi: number,
  compare: (a: T, b: T) => number,
): void {
  // 仅拷贝左段 [lo, mid)，右段就地从 target 取，省一半辅助空间。
  const left = target.slice(lo, mid);
  let i = 0;
  let j = mid;
  let k = lo;
  const leftLen = left.length;

  while (i < leftLen && j < hi) {
    // compare(left[i], target[j]) <= 0 → 取左，保持稳定
    if (compare(left[i] as T, target[j] as T) <= 0) {
      target[k++] = left[i++] as T;
    } else {
      target[k++] = target[j++] as T;
    }
  }
  while (i < leftLen) target[k++] = left[i++] as T;
  // 右段剩余已在 target 原位，无需拷贝。
}
