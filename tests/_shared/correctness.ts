/**
 * 正确性测试共享用例集合：供 P2 各算法 spec 复用，避免逐算法复制样板。
 *
 * 用法：在算法 spec 中 `runCorrectnessMatrix('insertionSort', insertionSort)`。
 * 每个用例与 bubbleSort.spec.ts 的 P1 测试集保持一致口径：
 *   空集 / 单元素 / 升序 / 逆序 / 负数 / NaN 排尾 / 重复值 /
 *   大随机样本多重集守恒 / order:desc / 自定义比较器 /
 *   混合类型抛错 / 原地语义 / 副本语义。
 */

import { it, expect } from 'vitest';
import type { Comparator, SortOptions } from '../../src/types.js';
import {
  isSorted,
  assertSorted,
  sameMultiset,
} from '../../src/utils/isSorted.js';
import { defaultCompare } from '../../src/utils/compare.js';

export type SortFn = <T>(arr: T[], opts?: SortOptions<T>) => T[];

/**
 * 对给定排序函数跑完整正确性矩阵。label 用于 describe 命名。
 */
export function runCorrectnessMatrix(label: string, sortFn: SortFn): void {
  it('handles empty array', () => {
    const r = sortFn([]);
    expect(r).toEqual([]);
    expect(isSorted(r)).toBe(true);
  });

  it('handles single element', () => {
    const r = sortFn([42]);
    expect(r).toEqual([42]);
    expect(isSorted(r)).toBe(true);
  });

  it('sorts already ascending input', () => {
    const r = sortFn([1, 2, 3, 4, 5]);
    expect(r).toEqual([1, 2, 3, 4, 5]);
    expect(isSorted(r)).toBe(true);
  });

  it('sorts descending input', () => {
    const r = sortFn([5, 4, 3, 2, 1]);
    expect(r).toEqual([1, 2, 3, 4, 5]);
    expect(isSorted(r)).toBe(true);
  });

  it('handles negatives', () => {
    const r = sortFn([3, -1, 0, -7, 2]);
    expect(r).toEqual([-7, -1, 0, 2, 3]);
    assertSorted(r);
  });

  it('places NaN at the tail (ascending)', () => {
    const r = sortFn([3, NaN, 1, NaN, 2]);
    const finite = r.filter((x) => !Number.isNaN(x));
    expect(finite).toEqual([1, 2, 3]);
    const nanCount = r.filter((x) => Number.isNaN(x)).length;
    expect(nanCount).toBe(2);
    expect(r.length).toBe(5);
  });

  it('handles duplicates', () => {
    const input = [3, 1, 3, 2, 1];
    const r = sortFn(input);
    expect(r).toEqual([1, 1, 2, 3, 3]);
    expect(sameMultiset(input, r)).toBe(true);
  });

  it('sorts a large random sample and preserves multiset', () => {
    const input = Array.from(
      { length: 500 },
      (_, i) => (i * 2654435761) % 1000,
    );
    const r = sortFn(input);
    assertSorted(r);
    expect(sameMultiset(input, r)).toBe(true);
    expect(r.length).toBe(500);
  });

  it('respects order:desc', () => {
    const r = sortFn([1, 5, 2, 4, 3], { order: 'desc' as const });
    expect(r).toEqual([5, 4, 3, 2, 1]);
    assertSorted(r, undefined, { order: 'desc' });
  });

  it('uses custom comparator', () => {
    const r = sortFn(['apple', 'pear', 'kiwi'], {
      compare: ((a: string, b: string) =>
        a.length - b.length) as Comparator<string>,
    });
    // 按字符串长度升序：pear(4) 与 kiwi(4) 等长的相对顺序
    // 取决于算法稳定性 —— 由 stability 套件单独断言，这里只校验排序结果合法。
    expect(
      isSorted(r, (a, b) => (a as string).length - (b as string).length),
    ).toBe(true);
    expect(r).toHaveLength(3);
    expect(
      sameMultiset(['apple', 'pear', 'kiwi'], r as unknown as string[]),
    ).toBe(true);
  });

  it('throws on mixed types without custom comparator', () => {
    expect(() => sortFn([1, 'a'] as unknown as number[])).toThrowError(
      TypeError,
    );
  });

  it('sorts in place by default (returns same reference)', () => {
    const input = [3, 1, 2];
    const r = sortFn(input);
    expect(r).toBe(input);
    expect(input).toEqual([1, 2, 3]);
  });

  it('returns a copy when inPlace:false (input untouched)', () => {
    const input = [3, 1, 2];
    const r = sortFn(input, { inPlace: false });
    expect(r).not.toBe(input);
    expect(input).toEqual([3, 1, 2]);
    expect(r).toEqual([1, 2, 3]);
  });
}

/** 共享暴露 defaultCompare 的独立用例（与 bubbleSort spec 对齐）。 */
export function defaultCompareSanity(): void {
  it('defaultCompare is exposed and works standalone', () => {
    expect(defaultCompare(1, 2)).toBeLessThan(0);
    expect(defaultCompare(2, 1)).toBeGreaterThan(0);
    expect(defaultCompare(1, 1)).toBe(0);
    expect(defaultCompare('a', 'b')).toBeLessThanOrEqual(0);
  });
}
