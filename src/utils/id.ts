import { randomUUID } from 'expo-crypto';

/**
 * A new unique ID for a database row (UUID v4).
 * Example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 */
export function newId(): string {
  return randomUUID();
}