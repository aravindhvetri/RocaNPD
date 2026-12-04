import type { IMaterialGroupEntryRow } from "./Interface";

function normalizeKey(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * Within-request Code duplicates (case-insensitive).
 * Empty Code is allowed for Initiator — blanks are skipped.
 */
export function findDuplicateMaterialGroupCode(
  selectedConfigIds: number[],
  entriesByConfigId: Record<number, IMaterialGroupEntryRow[]>,
): string | null {
  const seen = new Set<string>();

  for (const configId of selectedConfigIds) {
    const rows = entriesByConfigId[configId] || [];
    for (const row of rows) {
      const code = (row.code || "").trim();
      if (!code) {
        continue;
      }

      const key = normalizeKey(code);
      if (seen.has(key)) {
        return `"${code}" already exists as a Code.`;
      }
      seen.add(key);
    }
  }

  return null;
}

/**
 * Within-request Code duplicates.
 * Description uniqueness is not checked here.
 */
export function findDuplicateMaterialGroupField(
  selectedConfigIds: number[],
  entriesByConfigId: Record<number, IMaterialGroupEntryRow[]>,
): string | null {
  return findDuplicateMaterialGroupCode(selectedConfigIds, entriesByConfigId);
}
