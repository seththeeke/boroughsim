import type { ReactElement } from "react";
import { MONITORING_PATH } from "../../routes/pagePaths";
import { usePipelineStatus } from "../../hooks/usePipelineStatus";
import { PipelineStagesView } from "../pipeline/PipelineStagesView";
import { PipelineExecutionHistory } from "../pipeline/PipelineExecutionHistory";
import { PipelineBuildDurationChart } from "../pipeline/PipelineBuildDurationChart";
import { PageFrame } from "../PageFrame";

const GITHUB_REPO_URL = "https://github.com/seththeeke/nyc-311";

function Section({ title, children }: { title: string; children: ReactElement }): ReactElement {
  return (
    <section className="glass rounded-2xl p-4">
      <h2 className="text-sm font-semibold tracking-wide text-fg uppercase">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function PipelineMonitoringPage(): ReactElement {
  const { data, isPending, isError, error } = usePipelineStatus();

  return (
    <PageFrame
      title="Pipeline"
      back={{ to: MONITORING_PATH, label: "Monitoring" }}
      titleGradient="from-hue-violet via-hue-blue to-hue-cyan"
      blobs={[
        "animate-aurora-2 -top-40 right-0 h-[26rem] w-[26rem] bg-violet-600/25",
        "animate-aurora-1 -bottom-32 -left-24 h-[22rem] w-[22rem] bg-blue-600/15",
      ]}
      glow="SHORT"
      headerAside={
        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line bg-panel px-3 py-1 text-sm font-medium text-fg-muted backdrop-blur transition-colors hover:border-violet-400/40 hover:text-fg"
        >
          View on GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
      }
    >
      <p className="mt-2 text-fg-subtle">Nyc311Pipeline status — read-only, refreshes every 30s.</p>

      {isPending && <p className="mt-6 text-fg-subtle">Loading…</p>}

      {isError && (
        <p role="alert" className="mt-6 text-danger">
          Failed to load pipeline status{error instanceof Error ? `: ${error.message}` : "."}
        </p>
      )}

      {!isPending && !isError && data.stages.length === 0 && (
        <p className="mt-6 text-fg-subtle">No pipeline state available yet.</p>
      )}

      {!isPending && !isError && data.stages.length > 0 && (
        <div className="mt-6 flex flex-col gap-4">
          <Section title="Stages">
            <PipelineStagesView stages={data.stages} />
          </Section>
          <Section title="Build duration">
            <PipelineBuildDurationChart executions={data.executions} />
          </Section>
          <Section title="Execution history">
            <PipelineExecutionHistory executions={data.executions} />
          </Section>
        </div>
      )}
    </PageFrame>
  );
}
