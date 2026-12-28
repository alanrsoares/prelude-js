import curry from '../Func/curry.js'

/**
 * Right scan over a list with an initial accumulator; curried.
 *
 * @example
 * ```ts
 * scanr((a: number, b: number) => a + b, 0, [1, 2, 3]) //=> [6, 5, 3, 0]
 * ```
 */
const scanr = curry(
  (
    fn: (value: unknown, acc: unknown, index: number, array: readonly unknown[]) => unknown,
    init: unknown,
    xs: readonly unknown[],
  ) => {
    const result = [init]
    for (let i = xs.length - 1; i >= 0; i--) {
      if (!(i in xs)) continue
      result.push(fn(xs[i], result[result.length - 1], i, xs))
    }
    return result.reverse()
  },
) as unknown as {
  <A, B>(
    fn: (value: B, acc: A, index: number, array: readonly B[]) => A,
  ): (initial: A) => (xs: readonly B[]) => A[]
  <A, B>(
    fn: (value: B, acc: A, index: number, array: readonly B[]) => A,
    initial: A,
  ): (xs: readonly B[]) => A[]
  <A, B>(
    fn: (value: B, acc: A, index: number, array: readonly B[]) => A,
    initial: A,
    xs: readonly B[],
  ): A[]
}

export default scanr
