import type { ReactElement } from "react";
import { MONITORING_PATH } from "../../routes/pagePaths";
import { useLambdaMetrics } from "../../hooks/useLambdaMetrics";
import { LambdaHealthChart } from "../monitoring/LambdaHealthChart";
import { PageFrame } from "../PageFrame";

/**
 * Added after the 2026-08-22 fan-out-Lambda incident: a Lambda erroring on
 * every single invocation went unnoticed for days, with nothing in the
 * UI ever surfacing it. One chart per monitored Lambda, invocation/
 * success/error counts over the last 7 days.
 */
export function LambdaMonitoringPage(): ReactElement {
  const { data, isPending, isError, error } = useLambdaMetrics();

  return (
    <PageFrame
      title="Lambda Health"
      back={{ to: MONITORING_PATH, label: "Monitoring" }}
      titleGradient="from-hue-amber via-hue-orange to-hue-red"
      blobs={[
        "animate-aurora-1 -top-40 -right-16 h-[26rem] w-[26rem] bg-amber-500/25",
        "animate-aurora-3 -bottom-32 -left-24 h-[22rem] w-[22rem] bg-orange-600/15",
      ]}
      glow="SHORT"
    >
      <p className="mt-2 text-fg-subtle">Invocations, successes, errors, and latency per Lambda over the last 7 days.</p>

      {isPending && <p className="mt-6 text-fg-subtle">Loading…</p>}

      {isError && (
        <p role="alert" className="mt-6 text-danger">
          Failed to load Lambda metrics{error instanceof Error ? `: ${error.message}` : "."}
        </p>
      )}

      {!isPending && !isError && data.length === 0 && (
        <p className="mt-6 text-fg-subtle">No monitored Lambdas configured.</p>
      )}

      {!isPending && !isError && data.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {data.map((lambda) => (
            <LambdaHealthChart key={lambda.functionName} lambda={lambda} />
          ))}
        </div>
      )}
    </PageFrame>
  );
}
