import { describe, it, expect } from 'vitest';
import { bubbleSort } from '../../src/algorithms/bubbleSort.js';
import {
  isSorted,
  assertSorted,
  sameMultiset,
} from '../../src/utils/isSorted.js';
import { defaultCompare } from '../../src/utils/compare.js';

describe('bubbleSort — correctness', () => {
  it('handles empty array', () => {
    const r = bubbleSort([]);
    expect(r).toEqual([]);
    expect(isSorted(r)).toBe(true);
  });

  it('handles single element', () => {
    const r = bubbleSort([42]);
    expect(r).toEqual([42]);
    expect(isSorted(r)).toBe(true);
  });

  it('sorts already ascending input (early termination)', () => {
    const input = [1, 2, 3, 4, 5];
    const r = bubbleSort(input);
    expect(r).toEqual([1, 2, 3, 4, 5]);
    expect(isSorted(r)).toBe(true);
  });

  it('sorts descending input', () => {
    const input = [5, 4, 3, 2, 1];
    const r = bubbleSort(input);
    expect(r).toEqual([1, 2, 3, 4, 5]);
    expect(isSorted(r)).toBe(true);
  });

  it('handles negatives', () => {
    const input = [3, -1, 0, -7, 2];
    const r = bubbleSort(input);
    expect(r).toEqual([-7, -1, 0, 2, 3]);
    assertSorted(r);
  });

  it('places NaN at the tail (ascending)', () => {
    const input = [3, NaN, 1, NaN, 2];
    const r = bubbleSort(input);
    // NaN 排尾；数值段有序
    const finite = r.filter((x) => !Number.isNaN(x));
    expect(finite).toEqual([1, 2, 3]);
    const nanCount = r.filter((x) => Number.isNaN(x)).length;
    expect(nanCount).toBe(2);
    expect(r.length).toBe(5);
  });

  it('handles duplicates', () => {
    const input = [3, 1, 3, 2, 1];
    const r = bubbleSort(input);
    expect(r).toEqual([1, 1, 2, 3, 3]);
    expect(sameMultiset(input, r)).toBe(true);
  });

  it('sorts a large random sample and preserves multiset', () => {
    const input = Array.from(
      { length: 500 },
      (_, i) => (i * 2654435761) % 1000,
    );
    const r = bubbleSort(input);
    assertSorted(r);
    expect(sameMultiset(input, r)).toBe(true);
    expect(r.length).toBe(500);
  });

  it('respects order:desc', () => {
    const input = [1, 5, 2, 4, 3];
    const r = bubbleSort(input, { order: 'desc' });
    expect(r).toEqual([5, 4, 3, 2, 1]);
    assertSorted(r, undefined, { order: 'desc' });
  });

  it('uses custom comparator', () => {
    const input = ['apple', 'pear', 'kiwi'];
    // 按字符串长度升序：pear(4) 与 kiwi(4) 等长，
    // 冒泡为稳定排序 → 保持原序 pear 在 kiwi 前。
    const r = bubbleSort(input, {
      compare: (a, b) => a.length - b.length,
    });
    expect(r).toEqual(['pear', 'kiwi', 'apple']);
  });

  it('throws on mixed types without custom comparator', () => {
    expect(() => bubbleSort([1, 'a'] as unknown as number[])).toThrowError(
      TypeError,
    );
  });

  it('sorts in place by default (returns same reference)', () => {
    const input = [3, 1, 2];
    const r = bubbleSort(input);
    expect(r).toBe(input); // 同引用
    expect(input).toEqual([1, 2, 3]); // 输入被原地修改
  });

  it('returns a copy when inPlace:false (input untouched)', () => {
    const input = [3, 1, 2];
    const r = bubbleSort(input, { inPlace: false });
    expect(r).not.toBe(input);
    expect(input).toEqual([3, 1, 2]); // 输入未变
    expect(r).toEqual([1, 2, 3]);
  });

  it('defaultCompare is exposed and works standalone', () => {
    expect(defaultCompare(1, 2)).toBeLessThan(0);
    expect(defaultCompare(2, 1)).toBeGreaterThan(0);
    expect(defaultCompare(1, 1)).toBe(0);
    expect(defaultCompare('a', 'b')).toBeLessThanOrEqual(0);
  });
});
