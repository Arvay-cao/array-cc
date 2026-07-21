import type { SortOptions } from '../types.js';
import { resolveComparator } from '../utils/compare.js';

/**
 * 插入排序（原地）。
 *
 * - inPlace:true（缺省）：原地排序，返回同数组。
 * - inPlace:false：返回 arr.slice() 副本，输入不变。
 * - 对「近有序 / 小规模」极度友好：近有序输入近乎 O(n)；
 *   作为 P4 混合排序（Introsort / 归并递归叶节点）的子例程伏笔，
 *   规模 ≤ INSERTION_THRESHOLD 时短路到此（见 P4）。
 * - 稳定：等值元素保持原序（逐个向前插入，遇不大于即停）。
 */
export function insertionSort<T>(arr: T[], opts?: SortOptions<T>): T[] {
  const compare = resolveComparator<T>(opts);
  const target = opts?.inPlace === false ? arr.slice() : arr;
  const n = target.length;

  for (let i = 1; i < n; i++) {
    const cur = target[i] as T;
    let j = i - 1;
    // 稳定性关键：使用 > 而非 >=，等值不后移，保持原序。
    while (j >= 0 && compare(target[j] as T, cur) > 0) {
      target[j + 1] = target[j] as T;
      j--;
    }
    target[j + 1] = cur;
  }
  return target;
}
