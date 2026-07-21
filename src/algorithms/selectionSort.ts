import type { SortOptions } from '../types.js';
import { resolveComparator } from '../utils/compare.js';
import { swap } from '../utils/swap.js';

/**
 * 选择排序（原地）。
 *
 * - inPlace:true（缺省）：原地排序，返回同数组。
 * - inPlace:false：返回 arr.slice() 副本，输入不变。
 * - 唯一好处是「最多 n 次交换」，写入成本高的场景才用。
 * - ⚠️ 不稳定：跨距离交换会打乱等值元素的相对顺序
 *   （如 [2a, 2b, 1] 第一轮把 1 与 2a 交换 → [1, 2b, 2a]）。
 * - 与数据形态无关：无论随机 / 近有序 / 逆序，比较次数恒为 O(n²)。
 */
export function selectionSort<T>(arr: T[], opts?: SortOptions<T>): T[] {
  const compare = resolveComparator<T>(opts);
  const target = opts?.inPlace === false ? arr.slice() : arr;
  const n = target.length;

  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (compare(target[j] as T, target[min] as T) < 0) {
        min = j;
      }
    }
    if (min !== i) swap(target, i, min);
  }
  return target;
}
