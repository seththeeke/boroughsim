import { useState, type ReactElement } from "react";
import { ADMIN_PATH } from "../../routes/pagePaths";
import { useCapacity } from "../../hooks/useCapacity";
import { AddCapacityForm } from "../capacity/AddCapacityForm";
import { CapacityRosterTable } from "../capacity/CapacityRosterTable";
import { CapacityStatsPanel } from "../capacity/CapacityStatsPanel";
import { PageFrame } from "../PageFrame";
import { ADMIN_AURORA_BLOBS, ADMIN_TITLE_GRADIENT } from "../pageLayout";

/**
 * The admin-gated Capacity page (`10-capacity-modeling-and-integration.md`
 * §2.2) — live fleet stats, the active roster, add/remove controls. Not
 * yet wired into scheduling (Leg 1.5) — this is purely CRUD + views.
 */
export function CapacityManagementPage(): ReactElement {
  const { status, isLoading, error, addCapacity, isAdding, addError, removeCapacity, isRemoving, removeError } =
    useCapacity();
  const [removingOperatorId, setRemovingOperatorId] = useState<string | null>(null);

  async function handleRemove(operatorId: string): Promise<void> {
    setRemovingOperatorId(operatorId);
    try {
      await removeCapacity(operatorId);
    } catch {
      /* removeError already surfaces the failure below. */
    } finally {
      setRemovingOperatorId(null);
    }
  }

  return (
    <PageFrame
      title="Capacity"
      back={{ to: ADMIN_PATH, label: "Admin" }}
      titleGradient={ADMIN_TITLE_GRADIENT}
      blobs={ADMIN_AURORA_BLOBS}
      glow="TALL"
    >
      <p className="mt-2 text-fg-subtle">Manage the vehicle fleet — add or remove capacity.</p>

      {isLoading && <p className="mt-8 text-fg-subtle">Loading…</p>}
      {error && (
        <p role="alert" className="mt-8 text-danger">
          {error.message}
        </p>
      )}

      {status && (
        <div className="mt-8 space-y-8 glass rounded-2xl p-6">
          <CapacityStatsPanel status={status} />

          <section>
            <h2 className="text-lg font-semibold text-fg">Add capacity</h2>
            <div className="mt-3">
              <AddCapacityForm roster={status.roster} onAdd={addCapacity} isAdding={isAdding} error={addError} />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-fg">Active fleet</h2>
            {removeError && (
              <p role="alert" className="mt-2 text-sm text-danger">
                {removeError.message}
              </p>
            )}
            <div className="mt-3">
              <CapacityRosterTable
                roster={status.roster}
                onRemove={(operatorId) => void handleRemove(operatorId)}
                removingOperatorId={isRemoving ? removingOperatorId : null}
              />
            </div>
          </section>
        </div>
      )}
    </PageFrame>
  );
}
