import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { canPage } from "../../services/workspace.js";

export default function WorkspaceHeader({
  ctx,
  menuOpen,
  onMenu,
  onNavigate,
}) {
  const { actor, s } = ctx;

  const unread = (s.notifications || []).filter(
    (notification) => !notification.read
  ).length;

  const initials = (actor.name || actor.role)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <header className="fc-shell-header">
      <button
        type="button"
        className="fc-header-action fc-menu-toggle"
        aria-label="Open navigation"
        aria-expanded={menuOpen}
        aria-controls="fc-mobile-drawer"
        onClick={onMenu}
      >
        <span aria-hidden="true">☰</span>
      </button>

      <div className="fc-shell-brand">
        <span className="fc-shell-logo">
          <Icon name="lock" size={21} />
        </span>

        <strong>Famous Communication</strong>
      </div>

      <div className="fc-header-actions">
        {canPage(actor, "notifications") && (
          <button
            type="button"
            className="fc-header-action fc-notification"
            aria-label={`Notifications, ${unread} unread`}
            onClick={() => onNavigate("notifications")}
          >
            <Icon name="bell" size={22} />

            {unread > 0 && (
              <span className="fc-unread">
                {unread > 99 ? "99+" : unread}
              </span>
            )}
          </button>
        )}

        {canPage(actor, "profile") && (
          <button
            type="button"
            className="fc-header-profile"
            aria-label="Open profile and settings"
            onClick={() => onNavigate("profile")}
          >
            <span className="fc-avatar" aria-hidden="true">
              {initials}
            </span>

            <span className="fc-header-identity">
              <strong>{actor.name || actor.role}</strong>
              <small>{actor.role}</small>
            </span>

            <Icon name="chevron" size={15} />
          </button>
        )}
      </div>
    </header>
  );
}