import type { ReactElement } from "react";
import { MONITORING_PATH } from "../../routes/pagePaths";
import { usePollerMetrics } from "../../hooks/usePollerMetrics";
import { PollerMetricsTable } from "../PollerMetricsTable";
import { IngestionStatTiles } from "../ingestion/IngestionStatTiles";
import { RunHistoryStrip } from "../ingestion/RunHistoryStrip";
import { IngestionVolumeChart } from "../ingestion/IngestionVolumeChart";
import { CursorStatusCard } from "../ingestion/CursorStatusCard";
import { PageFrame } from "../PageFrame";

function Section({ title, children }: { title: string; children: ReactElement }): ReactElement {
  return (
    <section className="glass rounded-2xl p-4">
      <h2 className="text-sm font-semibold tracking-wide text-fg uppercase">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function IngestionMonitoringPage(): ReactElement {
  const { data, isPending, isError, error } = usePollerMetrics();

  return (
    <PageFrame
      title="Ingestion"
      back={{ to: MONITORING_PATH, label: "Monitoring" }}
      titleGradient="from-hue-cyan via-hue-blue to-hue-violet"
      blobs={[
        "animate-aurora-1 -top-40 -right-16 h-[26rem] w-[26rem] bg-cyan-500/25",
        "animate-aurora-3 -bottom-32 -left-24 h-[22rem] w-[22rem] bg-blue-600/15",
      ]}
      glow="SHORT"
    >
      <p className="mt-2 text-fg-subtle">NYC 311 poller run history.</p>

      {isPending && <p className="mt-6 text-fg-subtle">Loading…</p>}

      {isError && (
        <p role="alert" className="mt-6 text-danger">
          Failed to load ingestion metrics{error instanceof Error ? `: ${error.message}` : "."}
        </p>
      )}

      {!isPending && !isError && (
        <div className="mt-6 flex flex-col gap-4">
          <Section title="Ingestion cursor">
            <CursorStatusCard cursor={data.cursor} />
          </Section>

          {data.metrics.length === 0 && <p className="text-fg-subtle">No poller runs recorded yet.</p>}

          {data.metrics.length > 0 && (
            <>
              <IngestionStatTiles metrics={data.metrics} />
              <Section title="Run history">
                <RunHistoryStrip metrics={data.metrics} />
              </Section>
              <Section title="Ingestion volume">
                <IngestionVolumeChart metrics={data.metrics} />
              </Section>
              <Section title="All runs">
                <PollerMetricsTable metrics={data.metrics} />
              </Section>
            </>
          )}
        </div>
      )}
    </PageFrame>
  );
}
