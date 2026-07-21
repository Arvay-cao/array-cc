/**
 * 类型契约：排序库对外接口。
 *
 * 与 stdlib Array.prototype.sort 的比较器语义对齐：
 * 返回负数表示 a 排在 b 之前，零表示相等，正数表示 a 排在 b 之后。
 */

/** 比较器：返回负/零/正值，决定 a 与 b 的相对顺序。 */
export type Comparator<T> = (a: T, b: T) => number;

/** 排序方向：升序或降序。 */
export type SortOrder = 'asc' | 'desc';

/** 所有排序算法共享的选项。 */
export interface SortOptions<T> {
  /** 自定义比较器；缺省时使用默认比较器。 */
  compare?: Comparator<T>;
  /** 排序方向，缺省为 'asc'。 */
  order?: SortOrder;
  /** true 原地排序并返回同数组；false 返回副本。缺省 true。 */
  inPlace?: boolean;
}
