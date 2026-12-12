import type { ReactElement } from "react";
import { MonitoringTile, type MonitoringTileAccent } from "../MonitoringTile";
import { CapacityIcon, FeatureFlagIcon, SqlConsoleIcon } from "../monitoring/MonitoringTileIcons";
import { useAuth } from "../../hooks/useAuth";
import { PageBackdrop } from "../PageBackdrop";
import { ADMIN_AURORA_BLOBS, PAGE_CONTENT_CLASSES } from "../pageLayout";
import { ADMIN_CAPACITY_PATH, ADMIN_FEATURE_FLAGS_PATH, ADMIN_WAREHOUSE_PATH } from "../../routes/pagePaths";

interface AdminTileConfig {
  title: string;
  description: string;
  to: string;
  accent: MonitoringTileAccent;
  icon: ReactElement;
}

const ADMIN_TILES: AdminTileConfig[] = [
  {
    title: "Capacity",
    description: "Manage the vehicle fleet — add or remove capacity, and see live availability and cost.",
    to: ADMIN_CAPACITY_PATH,
    accent: "emerald",
    icon: <CapacityIcon />,
  },
  {
    title: "Data Warehouse",
    description: "Browse the schema, run ad-hoc queries, and manage self-service scheduled jobs.",
    to: ADMIN_WAREHOUSE_PATH,
    accent: "violet",
    icon: <SqlConsoleIcon />,
  },
  {
    title: "Feature Flags",
    description: "Manage flags and experiments — treatments, per-Operator overrides, and percentage splits.",
    to: ADMIN_FEATURE_FLAGS_PATH,
    accent: "amber",
    icon: <FeatureFlagIcon />,
  },
];

/**
 * The tile-grid landing page behind `AdminRoute`
 * (`10-capacity-modeling-and-integration.md` §2.2) — same visual pattern
 * as the public `MonitoringPage`, but every tile here is a mutating admin
 * tool, not a read-only report.
 */
export function AdminPage(): ReactElement {
  const { user, signOut } = useAuth();

  return (
    <main className="relative min-h-full overflow-hidden bg-surface">
      <PageBackdrop blobs={ADMIN_AURORA_BLOBS} glow="TALL" />

      <div className={PAGE_CONTENT_CLASSES}>
        <div className="flex items-center justify-between">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-fg-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Admin &middot; BoroughSim
          </div>
          {user && (
            <div className="flex items-center gap-3 text-sm text-fg-subtle">
              <span>{user.email}</span>
              <button
                type="button"
                onClick={() => void signOut()}
                className="rounded-full border border-line bg-panel px-3 py-1 text-fg-muted hover:bg-panel-hover"
              >
                Sign out
              </button>
            </div>
          )}
        </div>

        <h1
          className="animate-fade-in-up mt-6 bg-gradient-to-r from-hue-emerald via-hue-cyan to-hue-violet bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-6xl"
          style={{ animationDelay: "80ms" }}
        >
          Admin
        </h1>
        <p className="animate-fade-in-up mt-4 max-w-xl text-lg text-fg-subtle" style={{ animationDelay: "150ms" }}>
          Management tools — signed in, mutating actions live here.
        </p>

        <div
          className="animate-fade-in-up mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2"
          style={{ animationDelay: "220ms" }}
        >
          {ADMIN_TILES.map((tile) => (
            <MonitoringTile key={tile.to} {...tile} />
          ))}
        </div>
      </div>
    </main>
  );
}
