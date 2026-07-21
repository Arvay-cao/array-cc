import type { Comparator, SortOptions } from '../types.js';

/**
 * 默认比较器。
 *
 * - 皆为 number：直接数值比较。NaN 一律排到末尾（升序与降序皆然），
 *   通过 Number.isNaN 判定，保证全等/含 NaN 输入行为可预测。
 * - 皆为 string：使用 localeCompare。
 * - 混合类型：抛 TypeError，避免隐式强转带来的歧义。
 */
export function defaultCompare<T>(a: T, b: T): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return compareNumbers(a, b);
  }
  if (typeof a === 'string' && typeof b === 'string') {
    return a.localeCompare(b);
  }
  throw new TypeError(
    `defaultCompare: mixed types not supported (${typeof a} vs ${typeof b}). Provide a custom comparator.`,
  );
}

/** number 比较，NaN 排尾。单独抽出便于 TypedArray 通道复用。 */
export function compareNumbers(a: number, b: number): number {
  const aNan = Number.isNaN(a);
  const bNan = Number.isNaN(b);
  if (aNan && bNan) return 0;
  if (aNan) return 1; // NaN 排到后面
  if (bNan) return -1;
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

/** 升序包装：不改变比较器方向。单次构造，热循环中不可重建。 */
export function ascending<T>(cmp: Comparator<T>): Comparator<T> {
  return (a, b) => cmp(a, b);
}

/** 降序包装：翻转比较器结果。单次构造，热循环中不可重建。 */
export function descending<T>(cmp: Comparator<T>): Comparator<T> {
  return (a, b) => cmp(b, a);
}

/**
 * 聚合 SortOptions 为最终比较器。算法层统一调用本函数，
 * 无需各自处理 order 与缺省 compare。
 */
export function resolveComparator<T>(opts?: SortOptions<T>): Comparator<T> {
  const cmp: Comparator<T> = opts?.compare ?? defaultCompare<T>;
  if (opts?.order === 'desc') {
    return descending(cmp);
  }
  return ascending(cmp);
}
