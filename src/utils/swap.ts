/** 原地交换：临时变量版（默认，缓存友好）。 */
export function swap<T>(arr: T[], i: number, j: number): void {
  if (i === j) return;
  const tmp = arr[i] as T;
  arr[i] = arr[j] as T;
  arr[j] = tmp;
}

/**
 * XOR 交换（仅整数语义）。P4 将在数值 TypedArray 通道上做 A/B 对照，
 * 实测现代 V8 上常无收益甚至变慢，故仅作对照，不进默认路径。
 * 注意：XOR swap 要求 i !== j，相同位置会归零，调用方须自行保证。
 */
export function xorSwap(
  arr: { [k: number]: number },
  i: number,
  j: number,
): void {
  if (i === j) return;
  let a = arr[i] as number;
  let b = arr[j] as number;
  a ^= b;
  b ^= a;
  a ^= b;
  arr[i] = a;
  arr[j] = b;
}
