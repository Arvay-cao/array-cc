import type { Comparator, SortOptions } from '../types.js';
import { resolveComparator } from './compare.js';

/** 判断数组是否（按给定比较器/选项）有序。测试与基准校验复用。 */
export function isSorted<T>(arr: T[], cmp?: Comparator<T>): boolean {
  const compare = cmp ?? resolveComparator<T>();
  for (let i = 1; i < arr.length; i++) {
    if (compare(arr[i - 1]!, arr[i]!) > 0) return false;
  }
  return true;
}

/** 断言有序，失败抛含原始数组快照的 Error。单测辅助。 */
export function assertSorted<T>(
  arr: T[],
  cmp?: Comparator<T>,
  opts?: SortOptions<T>,
): void {
  const compare = cmp ?? resolveComparator<T>(opts);
  for (let i = 1; i < arr.length; i++) {
    if (compare(arr[i - 1]!, arr[i]!) > 0) {
      throw new Error(
        `assertSorted failed at index ${i}. array snapshot: ${JSON.stringify(arr)}`,
      );
    }
  }
}

/** 判断结果与输入元素多重集一致（长度 + 计数相等）。 */
export function sameMultiset<T>(input: T[], output: T[]): boolean {
  if (input.length !== output.length) return false;
  const counts = new Map<T, number>();
  for (const v of input) counts.set(v, (counts.get(v) ?? 0) + 1);
  for (const v of output) {
    const c = counts.get(v);
    if (c === undefined || c === 0) return false;
    counts.set(v, c - 1);
  }
  return true;
}
