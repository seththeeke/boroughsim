/*
 * A leaf module: it imports no construct. Nyc311Stack.ts imports every
 * construct, so a base class like lambda/Nyc311Function.ts that read
 * these from there formed an import cycle, and any test file loading the
 * base class first failed with "Class extends value undefined" (#321).
 * Nyc311Stack.ts re-exports both, so existing imports keep working.
 */

/* Enum-like discriminator, ALL_CAPS per CLAUDE.md §6. */
export type Nyc311Environment = "TEST" | "PROD";

/*
 * The shared per-environment physical-name suffix, per CLAUDE.md §5.3 —
 * every named resource in this stack is suffixed this way (not just
 * tagged) so it's identifiable at a glance in the console/CLI, not only
 * by which CloudFormation stack it belongs to. Title-case, not ALL_CAPS —
 * physical infrastructure names follow their own convention, per
 * CLAUDE.md §6's carve-out.
 */
export const ENV_NAME_SUFFIX: Record<Nyc311Environment, string> = {
  TEST: "Test",
  PROD: "Prod",
};
