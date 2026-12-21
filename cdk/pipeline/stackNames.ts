import type { Nyc311Environment } from "../stack/Nyc311Stack";

/**
 * #312 — the one place BoroughSim's CloudFormation stack names are typed.
 * `Nyc311AppStage`, `bin/app.ts` and the ProdDiff step import them; the
 * CLI deny policy reads names off the stages' stacks, so a stack added
 * here is covered without a further edit. The customer's name lives in
 * `cdk/customer/customerConfig.ts` (CLAUDE.md §5.3 boundary).
 */
export const APP_STACK_NAME_BY_ENV: Record<Nyc311Environment, string> = {
  TEST: "Nyc311-Test",
  PROD: "Nyc311-Prod",
};

export const TEAM_CHAT_STACK_NAME_BY_ENV: Record<Nyc311Environment, string> = {
  TEST: "Nyc311TeamChat-Test",
  PROD: "Nyc311TeamChat-Prod",
};
