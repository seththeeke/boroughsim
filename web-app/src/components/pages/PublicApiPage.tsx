import type { ReactElement } from "react";
import { MONITORING_PATH } from "../../routes/pagePaths";
import { config } from "../../config";
import { PageFrame } from "../PageFrame";
import { PublicApiHealth } from "../publicApi/PublicApiHealth";
import { PublicApiOperations } from "../publicApi/PublicApiOperations";
import { PublicApiSpecDownload } from "../publicApi/PublicApiSpecDownload";

/** Monitoring → Public API (16-resident-action-models.md §6.2): its health, its operations, and the spec to download. */
export function PublicApiPage(): ReactElement {
  return (
    <PageFrame
      title="Public API"
      back={{ to: MONITORING_PATH, label: "Monitoring" }}
      titleGradient="from-hue-cyan via-hue-emerald to-hue-violet"
      blobs={[
        "animate-aurora-1 -top-40 -right-16 h-[26rem] w-[26rem] bg-cyan-500/20",
        "animate-aurora-3 -bottom-32 -left-24 h-[22rem] w-[22rem] bg-emerald-600/15",
      ]}
    >
      <PublicApiHealth />
      <PublicApiOperations baseUrl={config.publicApiBaseUrl} />
      <PublicApiSpecDownload />
    </PageFrame>
  );
}
