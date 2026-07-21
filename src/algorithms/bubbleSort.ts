import type { SortOptions } from '../types.js';
import { resolveComparator } from '../utils/compare.js';
import { swap } from '../utils/swap.js';

/**
 * 冒泡排序（原地）。
 *
 * - inPlace:true（缺省）：原地排序，返回同数组。
 * - inPlace:false：返回 arr.slice() 副本，输入不变。
 * - 早期终止优化：单趟无交换即 return（best case O(n)），
 *   作为 P4 混合排序/小数组切换的伏笔先埋入。
 */
export function bubbleSort<T>(arr: T[], opts?: SortOptions<T>): T[] {
  const compare = resolveComparator<T>(opts);
  const target = opts?.inPlace === false ? arr.slice() : arr;
  const n = target.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (compare(target[j]!, target[j + 1]!) > 0) {
        swap(target, j, j + 1);
        swapped = true;
      }
    }
    if (!swapped) break; // 早终止：本趟已有序
  }
  return target;
}
