/**
 * Runtime immutability helper for SSF health safety contracts.
 * Safety invariants must hold even when a consumer bypasses TypeScript's
 * readonly types, so nested arrays and plain objects are frozen recursively.
 */
export function deepFreeze<T>(value: T): T {
  if (value === null || typeof value !== 'object') return value;

  Object.freeze(value);
  for (const key of Object.keys(value)) {
    deepFreeze((value as unknown as Record<string, unknown>)[key]);
  }
  return value;
}
