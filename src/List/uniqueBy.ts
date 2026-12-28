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
  return Array.from(new Set(xs.map(fn)))
}) as unknown as {
  <A, B>(fn: Accessor<A, B>): (xs: readonly A[]) => B[]
  <A, B>(fn: Accessor<A, B>, xs: readonly A[]): B[]
}

export default uniqueBy
