import React from "react";
import { Icon } from "../../components/Icon.jsx";

import {
  activePage,
  labels,
  mobilePages,
  navigationGroups,
  pageLabel,
} from "../../config/workspaceNavigation.js";

export function WorkspaceSidebar({
  ctx,
  hindi,
  onNavigate,
  onClose,
}) {
  const { actor, page, logout } = ctx;
  const selected = activePage(page);

  return (
    <div className="fc-sidebar-inner">
      {/* Business information */}

      <div className="fc-sidebar-account">
        <span className="fc-business-icon">
          <Icon name="grid" size={21} />
        </span>

        <div>
          <strong>
            {actor.business || "Famous Communication"}
          </strong>

          <small>{actor.role} workspace</small>
        </div>

        {onClose && (
          <button
            type="button"
            className="fc-drawer-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            ×
          </button>
        )}
      </div>

      {/* Role-based sidebar navigation */}

      <nav
        className="fc-sidebar-nav"
        aria-label="Workspace navigation"
      >
        {navigationGroups(actor, hindi).map((group) => (
          <section
            className="fc-nav-group"
            key={group.id}
            aria-label={group.title}
          >
            <h2>{group.title}</h2>

            {group.pages.map((id) => (
              <button
                type="button"
                key={id}
                className={
                  "fc-nav-link" +
                  (selected === id ? " is-active" : "")
                }
                aria-current={
                  selected === id ? "page" : undefined
                }
                onClick={() => onNavigate(id)}
              >
                <Icon
                  name={labels[id]?.[1] || "grid"}
                  size={19}
                />

                <span>{pageLabel(id, hindi)}</span>

                {selected === id && (
                  <span
                    className="fc-active-dot"
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </section>
        ))}
      </nav>

      {/* Sidebar footer */}

      <div className="fc-sidebar-footer">
        <button
          type="button"
          className="fc-nav-link fc-sign-out"
          onClick={() => {
            onClose?.();
            logout();
          }}
        >
          <Icon name="back" size={19} />

          <span>
            {hindi ? "लॉग आउट" : "Sign out"}
          </span>
        </button>
      </div>
    </div>
  );
}

export function MobileNavigation({
  ctx,
  hindi,
  onNavigate,
}) {
  return (
    <nav
      className="fc-mobile-nav"
      aria-label="Quick navigation"
    >
      {mobilePages(ctx.actor).map((id) => {
        const selected = activePage(ctx.page) === id;

        const label =
          !hindi && id === "home"
            ? "Home"
            : !hindi && id === "profile"
              ? "Profile"
              : pageLabel(id, hindi);

        return (
          <button
            type="button"
            key={id}
            aria-current={
              selected ? "page" : undefined
            }
            className={selected ? "is-active" : ""}
            onClick={() => onNavigate(id)}
          >
            <Icon
              name={labels[id]?.[1] || "grid"}
              size={22}
            />

            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}