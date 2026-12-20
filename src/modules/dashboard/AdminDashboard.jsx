import React, {
  useEffect,
  useState,
} from "react";

import { Icon } from "../../components/Icon.jsx";
import { canPage } from "../../services/workspace.js";

import useDashboardRead from "./hooks/useDashboardRead.js";

import DashboardCharts from "./components/DashboardCharts.jsx";
import DashboardMetrics from "./components/DashboardMetrics.jsx";
import FinancialDrilldown from "./components/FinancialDrilldown.jsx";

import { metricMap } from "./dashboardData.js";

import "./dashboard.css";

const initialFilters = {
  scope: "combined",
  from: "",
  to: "",
};

const quickActions = [
  ["Network", "users", "network"],
  ["Customers", "user", "customers"],
  ["Inventory", "box", "inventory"],
  ["EMI sales", "wallet", "sales"],
  ["Collections", "wallet", "collections"],
  ["FES codes", "key", "codes"],
  ["Notifications", "bell", "notifications"],
  ["Business settings", "file", "profile"],
];

function DashboardImage({
  api,
  id,
  label,
}) {
  const [image, setImage] = useState(null);

  useEffect(() => {
    let active = true;
    let url;

    if (!id) return;

    api("/files/" + id)
      .then((response) => {
        const file = response.data;

        if (
          !active ||
          !["image/png", "image/jpeg"].includes(
            file?.mime
          )
        ) {
          return;
        }

        const bytes = Uint8Array.from(
          atob(file.base64),
          (c) => c.charCodeAt(0)
        );

        url = URL.createObjectURL(
          new Blob([bytes], {
            type: file.mime,
          })
        );

        setImage({ id, url });
      })
      .catch(() => {});

    return () => {
      active = false;

      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [api, id]);

  return id && image?.id === id ? (
    <img
      className="ad-image"
      src={image.url}
      alt={label}
    />
  ) : null;
}

export function AdminDashboard({ ctx }) {
  const [draft, setDraft] = useState(initialFilters);

  const [applied, setApplied] = useState(
    initialFilters
  );

  const [revision, setRevision] = useState(0);

  const [bannerIndex, setBannerIndex] = useState(0);

  const [validation, setValidation] = useState("");

  const query = Object.fromEntries(
    Object.entries(applied).filter(
      ([, value]) => value
    )
  );

  const { data, error, loading } = useDashboardRead(
    ctx.adminApi,
    "/dashboard",
    query,
    revision
  );

  const metrics = metricMap(data?.metrics);

  const banners = Array.isArray(data?.banners)
    ? data.banners
    : [];

  const banner =
    banners[
      bannerIndex % Math.max(1, banners.length)
    ];

  // Apply business scope and date filters.

  function apply(event) {
    event.preventDefault();

    if (
      draft.from &&
      draft.to &&
      draft.from > draft.to
    ) {
      setValidation(
        "From date must not be after To date."
      );

      return;
    }

    setValidation("");
    setApplied({ ...draft });
    setBannerIndex(0);
    setRevision((n) => n + 1);
  }

  // Reset dashboard filters.

  function reset() {
    setDraft(initialFilters);
    setApplied(initialFilters);
    setValidation("");
    setBannerIndex(0);
    setRevision((n) => n + 1);
  }

  const update = (name, value) =>
    setDraft((current) => ({
      ...current,
      [name]: value,
    }));

  return (
    <div className="admin-dashboard">
      {/* Dashboard welcome heading */}

      <header className="ad-welcome">
        <div>
          <DashboardImage
            api={ctx.adminApi}
            id={data?.logoId}
            label="Business logo"
          />

          <p>Admin workspace</p>

          <h1>Business overview</h1>

          <span>
            {ctx.actor.name} · {ctx.actor.business}
          </span>
        </div>

        <div className="ad-actions">
          {canPage(ctx.actor, "profile") && (
            <button
              className="ad-btn ad-white"
              onClick={() => ctx.go("profile")}
              type="button"
            >
              Business settings
            </button>
          )}

          <button
            className="ad-btn ad-ghost"
            type="button"
            disabled={loading}
            onClick={() =>
              setRevision((n) => n + 1)
            }
          >
            <Icon name="refresh" size={17} />

            {loading ? "Loading…" : "Refresh"}
          </button>
        </div>
      </header>

      {/* Compact filter panel */}

      <section className="ad-panel">
        <form
          className="ad-filters"
          onSubmit={apply}
        >
          <label>
            Business scope

            <select
              value={draft.scope}
              onChange={(e) =>
                update("scope", e.target.value)
              }
            >
              <option value="combined">
                Combined
              </option>

              <option value="direct">
                Direct
              </option>

              <option value="network">
                Network
              </option>
            </select>
          </label>

          <label>
            From date

            <input
              type="date"
              value={draft.from}
              max={draft.to || undefined}
              onChange={(e) =>
                update("from", e.target.value)
              }
            />
          </label>

          <label>
            To date

            <input
              type="date"
              value={draft.to}
              min={draft.from || undefined}
              onChange={(e) =>
                update("to", e.target.value)
              }
            />
          </label>

          <div className="ad-actions">
            <button
              className="ad-btn"
              type="submit"
            >
              Apply filters
            </button>

            <button
              className="ad-btn ad-outline"
              type="button"
              onClick={reset}
            >
              Reset
            </button>
          </div>
        </form>

        {validation && (
          <p
            className="ad-error"
            role="alert"
          >
            {validation}
          </p>
        )}

        <p className="ad-muted ad-filter-note">
          Date filters affect sales, partner registrations
          and financial report records; balances and
          current inventory remain snapshots.
        </p>
      </section>

      {/* Metrics and charts */}

      {loading ? (
        <section
          className="ad-panel"
          role="status"
        >
          Loading business metrics…
        </section>
      ) : error ? (
        <section className="ad-panel">
          <p className="ad-error" role="alert">
            {error}
          </p>

          <button
            className="ad-btn"
            onClick={() =>
              setRevision((n) => n + 1)
            }
            type="button"
          >
            Retry
          </button>
        </section>
      ) : (
        <>
          <DashboardMetrics
            metrics={metrics}
            wallet={data?.fes?.wallet}
          >
            <DashboardCharts
              metrics={metrics}
              counts={data?.fes?.counts}
            />
          </DashboardMetrics>

          {/* Business announcement */}

          {banner && (
            <section className="ad-panel">
              <DashboardImage
                api={ctx.adminApi}
                id={banner.imageId}
                label="Business announcement"
              />

              <h2>{banner.title}</h2>

              <p>{banner.message}</p>

              {banners.length > 1 && (
                <button
                  type="button"
                  className="ad-btn ad-outline"
                  onClick={() =>
                    setBannerIndex((n) => n + 1)
                  }
                >
                  Next announcement
                </button>
              )}
            </section>
          )}
        </>
      )}

      {/* Financial report */}

      <FinancialDrilldown
        key={JSON.stringify(query)}
        api={ctx.adminApi}
        filters={query}
        revision={revision}
      />

      {/* Quick navigation */}

      <section className="ad-panel">
        <h2>Quick actions</h2>

        <div className="ad-quick-grid">
          {quickActions
            .filter(([, , page]) =>
              canPage(ctx.actor, page)
            )
            .map(([label, icon, page]) => (
              <button
                key={page}
                type="button"
                className="ad-quick"
                onClick={() => ctx.go(page)}
              >
                <span className="ad-icon">
                  <Icon name={icon} size={21} />
                </span>

                <span>{label}</span>

                <Icon name="chevron" size={15} />
              </button>
            ))}
        </div>
      </section>
    </div>
  );
}