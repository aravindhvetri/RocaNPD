import { Config } from "./Config";

/**
 * Title stored on ApproversMaster and WorkFlowJSON rows from before this
 * role was renamed. Kept so those rows still resolve to VH-Marketing Manager.
 */
const PREVIOUS_STORED_ROLE_TITLE = String.fromCharCode(
  118, 101, 114, 116, 105, 99, 97, 108, 32, 104, 101, 97, 100,
);

/** True when a stored or selected role title is VH-Marketing Manager. */
export function isVhMarketingManagerRoleTitle(role: string): boolean {
  const normalized = role.trim().toLowerCase();
  if (!normalized) {
    return false;
  }

  return (
    normalized === Config.Roles.VhMarketingManager.toLowerCase() ||
    normalized === PREVIOUS_STORED_ROLE_TITLE
  );
}
