import type { ReactElement } from "react";
import { MONITORING_PATH } from "../../routes/pagePaths";
import { useWarehouseSchema } from "../../hooks/useWarehouseSchema";
import { WarehouseRelationshipDiagram } from "../data/WarehouseRelationshipDiagram";
import { PageFrame } from "../PageFrame";

/** Rendered only while the query is pending or errored — a not-pending state here is therefore an error. */
function QueryState({ isPending, error }: { isPending: boolean; error: unknown }): ReactElement {
  if (isPending) return <p className="text-fg-subtle">Loading…</p>;
  return (
    <p role="alert" className="text-danger">
      Failed to load warehouse schema
      {error instanceof Error ? `: ${error.message}` : "."}
    </p>
  );
}

/**
 * The data warehouse's public, read-only surface (7-data-warehousing.md
 * §12) — only the relationship diagram (15-resource-consolidation.md
 * §3.3); schema search lives on the admin warehouse page. Only reachable today via the
 * Monitoring page's "Data Modeling" tile, so its back link returns there
 * rather than to Home.
 */
export function DataPage(): ReactElement {
  const schemaQuery = useWarehouseSchema();

  return (
    <PageFrame
      title="Data"
      back={{ to: MONITORING_PATH, label: "Monitoring" }}
      titleGradient="from-hue-cyan via-hue-blue to-hue-violet"
      blobs={[
        "animate-aurora-1 -top-40 -left-16 h-[26rem] w-[26rem] bg-cyan-500/25",
        "animate-aurora-2 -bottom-32 -right-24 h-[22rem] w-[22rem] bg-blue-600/15",
      ]}
      glow="SHORT"
    >
      <p className="mt-2 text-fg-subtle">How the warehouse's tables relate to each other. Read-only.</p>

      <section aria-labelledby="relationships-heading" className="mt-6">
        <h2 id="relationships-heading" className="mb-2 text-sm font-semibold text-fg-muted">
          Relationships
        </h2>
        {schemaQuery.isPending || schemaQuery.isError ? (
          <QueryState isPending={schemaQuery.isPending} error={schemaQuery.error} />
        ) : schemaQuery.data.tables.length === 0 ? (
          <p className="text-fg-subtle">No warehouse tables catalogued yet.</p>
        ) : (
          <WarehouseRelationshipDiagram tables={schemaQuery.data.tables} />
        )}
      </section>
    </PageFrame>
  );
}
