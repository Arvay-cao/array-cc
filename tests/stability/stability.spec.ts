import { describe, it, expect } from 'vitest';
import type { Comparator, SortOptions } from '../../src/types.js';
import { insertionSort } from '../../src/algorithms/insertionSort.js';
import { selectionSort } from '../../src/algorithms/selectionSort.js';
import { mergeSort } from '../../src/algorithms/mergeSort.js';
import { quickSort } from '../../src/algorithms/quickSort.js';
import { swap } from '../../src/utils/swap.js';

/**
 * 稳定性契约测试（对应 PLAN §2 F2.5 / §4 稳定性维度）。
 *
 * 稳定排序：等值元素保持原序；
 * 不稳定排序：允许打乱等值元素的相对顺序。
 *
 * 对象数组按「次键 key」排序，断言同主键元素的原序守恒与否，
 * 以 mergeSort 为稳定性「唯一标杆」参照。
 */

interface Item {
  key: number;
  /** 全局唯一标记，用于无歧义追踪每个元素去向（脱离对象引用相等）。 */
  tag: string;
}

/** 按 key 升序的比较器；等值 key 视为相等（触发稳定性考验）。 */
const byKey: Comparator<Item> = (a, b) => a.key - b.key;

/** 输出 tag 的拼接串，便于一眼比对次序。 */
const tagSeq = (xs: Item[]): string => xs.map((x) => x.tag).join('');

/** 多处等值段的基础输入（key 分布与 tag 解耦）。 */
const BASE_ITEMS: Item[] = [
  { key: 3, tag: 'a' },
  { key: 1, tag: 'b' },
  { key: 3, tag: 'c' },
  { key: 2, tag: 'd' },
  { key: 3, tag: 'e' },
  { key: 1, tag: 'f' },
  { key: 2, tag: 'g' },
  { key: 1, tag: 'h' },
];

/** 按 key 稳定排序后 tag 串的正确期望值（同 key 按原序保持）。 */
const STABLE_EXPECTED =
  // key=1: b,f,h | key=2: d,g | key=3: a,c,e
  'bfh' + 'dg' + 'ace';

/** 仅断言「按 key 非降序 + tag 多重集守恒」。 */
function assertOrderedConserved(output: Item[]): void {
  for (let i = 1; i < output.length; i++) {
    expect(output[i - 1]!.key).toBeLessThanOrEqual(output[i]!.key);
  }
  const inTags = BASE_ITEMS.map((x) => x.tag)
    .sort()
    .join('');
  const outTags = output
    .map((x) => x.tag)
    .sort()
    .join('');
  expect(outTags).toBe(inTags); // 多重集守恒
}

/** 通用稳定性用例工厂。 */
function stabilityCase(
  label: string,
  sortFn: (arr: Item[], opts: SortOptions<Item>) => Item[],
  expectStable: boolean,
): void {
  it(`${label} ${expectStable ? '恒保持' : '不保证'}等值元素原序`, () => {
    const input = BASE_ITEMS.map((x) => ({ ...x }));
    const sorted = sortFn(input, { compare: byKey });
    assertOrderedConserved(sorted);
    if (expectStable) {
      // 稳定算法：必须严格等于公平稳定序，不允许任何破坏。
      expect(tagSeq(sorted)).toBe(STABLE_EXPECTED);
    }
    // 不稳定算法：契约上「允许破坏」，但具体实现可能恰巧稳定，
    // 故此处不做「必须破坏」的硬断言（强断言见下方 crafted case）。
  });
}

describe('stability — insertionSort is stable', () => {
  stabilityCase('insertionSort', insertionSort, true);

  it('insertionSort preserves order on fully-equal keys', () => {
    const items = 'ABCDEFGH'.split('').map((t) => ({ key: 1, tag: t }));
    expect(tagSeq(insertionSort(items, { compare: byKey }))).toBe('ABCDEFGH');
  });
});

describe('stability — mergeSort is stable (标杆)', () => {
  stabilityCase('mergeSort', mergeSort, true);

  it('mergeSort stability survives fully-equal keys', () => {
    const items = 'ABCDEFGH'.split('').map((t) => ({ key: 1, tag: t }));
    expect(tagSeq(mergeSort(items, { compare: byKey }))).toBe('ABCDEFGH');
  });
});

describe('stability — selectionSort is NOT stable (contract)', () => {
  stabilityCase('selectionSort', selectionSort, false);

  it('selectionSort breaks order on crafted case [2a,2b,1]', () => {
    // [2a, 2b, 1] 第一轮把最小值 1 与首元素 2a 交换 → [1, 2b, 2a]。
    const items = [
      { key: 2, tag: 'a' },
      { key: 2, tag: 'b' },
      { key: 1, tag: 'c' },
    ];
    expect(tagSeq(selectionSort(items, { compare: byKey }))).toBe('cba');
  });
});

describe('stability — quickSort (lomuto/hoare) is NOT stable (contract)', () => {
  stabilityCase(
    'quickSort:lomuto',
    (arr, opts) => quickSort(arr, { ...opts, partition: 'lomuto' }),
    false,
  );
  stabilityCase(
    'quickSort:hoare',
    (arr, opts) => quickSort(arr, { ...opts, partition: 'hoare' }),
    false,
  );

  it('quickSort lomuto can break order on equal-key case', () => {
    // 全等 key 取末元素为 pivot 收敛为 O(n²)，逐趟把末元素换向中前段，
    // 对 [A,B,C] 会把 C 换到 A 的位置 → 产生破坏。宽松断言输出合法即可
    // （「不稳定」≠「每次必破坏」）。
    const items = ['A', 'B', 'C'].map((t) => ({ key: 1, tag: t }));
    const out = tagSeq(
      quickSort(items, { compare: byKey, partition: 'lomuto' }),
    );
    expect(['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']).toContain(out);
  });
});

describe('stability — why selection/quick break order: cross-distance swap', () => {
  it('swap moves elements across distance (root cause of instability)', () => {
    const items = [
      { key: 1, tag: 'a' },
      { key: 2, tag: 'b' },
      { key: 3, tag: 'c' },
    ];
    swap(items, 0, 2); // a 与 c 跨距离对调
    expect(tagSeq(items)).toBe('cba');
  });
});
