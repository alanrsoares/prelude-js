import curry from '../Func/curry.js'
import type { Accessor } from '../types.js'

/**
 * Returns items unique by the value the accessor returns; curried.
 *
 * @example
 * ```ts
 * uniqueBy((o: { id: number }) => o.id, [{ id: 1 }, { id: 1 }, { id: 2 }]) //=> [1, 2]
 * ```
 */
const uniqueBy = curry((fn: Accessor<unknown, unknown>, xs: readonly unknown[]) => {
  const seen = new Set<unknown>()
  const result: unknown[] = []
  xs.forEach((value, index, array) => {
    const key = fn(value, index, array)
    if (seen.has(key)) return
    seen.add(key)
    result.push(key)
  })
  return result
}) as unknown as {
  <A, B>(fn: Accessor<A, B>): (xs: readonly A[]) => B[]
  <A, B>(fn: Accessor<A, B>, xs: readonly A[]): B[]
}

export default uniqueBy
