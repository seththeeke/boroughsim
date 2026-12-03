/*
 * Every step that builds, tests or diffs repo code runs Node 22, matching the
 * Lambdas' NODEJS_22_X and Vitest 5's engine (#167). Not `runtime-versions`:
 * it copies standard:7.0's cached 22, 51s on a cold host (#179). An empty
 * N_CACHE_PREFIX makes `n` download it fresh (~21s). The grep fails the step
 * if node is not 22. SelfMutate, FileAssets (#209), BrowserSmokeTests
 * (#215), PublishCoverage (#222) and IntegrationTests (#285) skip it and
 * use the image's Node 24: none runs Lambda code.
 */
export const NODE_22_INSTALL_COMMANDS = [
  'N_CACHE_PREFIX="$(mktemp -d)" n "$NODE_22_VERSION"',
  "node --version | grep -E '^v22[.]'",
];

/*
 * For steps on the image's default Node: logs the version and fails the
 * step if a future image default drops below 20.
 */
export const IMAGE_NODE_FLOOR_CHECK = "node --version | grep -E '^v(2[0-9]|[3-9][0-9])[.]'";

/*
 * For Vitest steps on the image's default Node (#285): Vitest 5's engines
 * are ^22.12 || ^24 || >=26, stricter than the >=20 floor above, so this
 * fails the step if the image's default ever drops below 24.
 */
export const IMAGE_NODE_VITEST_FLOOR_CHECK = "node --version | grep -E '^v(2[4-9]|[3-9][0-9])[.]'";
