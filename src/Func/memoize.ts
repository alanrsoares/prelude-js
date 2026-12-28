/**
 * Caches computed results, speeding up later calls with the same arguments.
 *
 * @example
 * ```ts
 * memoize((n: number) => n * 2)(2) //=> 4
 * ```
 */
export default function memoize<A extends readonly unknown[], R>(
  fn: (...args: A) => R,
): (...args: A) => R {
  interface Entry {
    children: Map<unknown, Entry>
    value?: R
  }
  const root: Entry = { children: new Map() }
  return (...args: A) => {
    let entry = root
    for (const arg of args) {
      let child = entry.children.get(arg)
      if (!child) {
        child = { children: new Map() }
        entry.children.set(arg, child)
      }
      entry = child
    }
    if (!('value' in entry)) {
      entry.value = fn(...args)
    }
    return entry.value as R
  }
}
