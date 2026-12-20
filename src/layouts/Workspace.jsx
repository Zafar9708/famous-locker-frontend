import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import WorkspaceTools from "../features/WorkspaceTools.jsx";

import WorkspaceHeader from "./components/WorkspaceHeader.jsx";

import {
  MobileNavigation,
  WorkspaceSidebar,
} from "./components/WorkspaceSidebar.jsx";

import "../styles/workspace.css";

export { labels } from "../config/workspaceNavigation.js";

export function Workspace({ ctx, children }) {
  const { actor, page, go } = ctx;

  const hindi =
    ctx.data.settings?.[actor.id]?.language === "Hindi";

  const [menuOpen, setMenuOpen] = useState(false);

  const drawer = useRef(null);
  const main = useRef(null);

  const closeMenu = () => {
    drawer.current?.close();
    setMenuOpen(false);
  };

  const openMenu = () => {
    if (drawer.current && !drawer.current.open) {
      drawer.current.showModal();
      setMenuOpen(true);
    }
  };

  const navigate = (id) => {
    closeMenu();
    go(id);
  };

  // Close mobile navigation on desktop screen.

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px)"
    );

    const onResize = () => {
      if (media.matches) {
        drawer.current?.close();
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", onResize);

    return () => {
      media.removeEventListener("change", onResize);
    };
  }, []);

  // Close drawer when current route changes.

  useEffect(() => {
    drawer.current?.close();
    setMenuOpen(false);
  }, [page]);

  // Prevent background scrolling while drawer is open.

  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const roleClass =
    actor.role === "Retailer"
      ? "retailer"
      : actor.role === "Customer"
        ? "customer"
        : "business";

  return (
    <div className={`app ${roleClass} fc-shell`}>
      {/* Accessibility */}

      <a
        className="fc-skip-link"
        href="#workspace-main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to main content
      </a>

      {/* Main header */}

      <WorkspaceHeader
        ctx={ctx}
        menuOpen={menuOpen}
        onMenu={openMenu}
        onNavigate={navigate}
      />

      {/* Desktop layout */}

      <div className="fc-shell-grid">
        <aside className="fc-desktop-sidebar">
          <WorkspaceSidebar
            ctx={ctx}
            hindi={hindi}
            onNavigate={navigate}
          />
        </aside>

        {/* Page content */}

        <main
          className="fc-shell-main"
          id="workspace-main"
          ref={main}
          tabIndex={-1}
        >
          <div className="content fc-shell-content">
            <WorkspaceTools ctx={ctx} />

            {children}
          </div>
        </main>
      </div>

      {/* Mobile and tablet navigation drawer */}

      <dialog
        ref={drawer}
        id="fc-mobile-drawer"
        className="fc-mobile-drawer"
        aria-label="Workspace navigation"
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMenu();
          }
        }}
      >
        <WorkspaceSidebar
          ctx={ctx}
          hindi={hindi}
          onNavigate={navigate}
          onClose={closeMenu}
        />
      </dialog>

      {/* Mobile bottom navigation */}

      <MobileNavigation
        ctx={ctx}
        hindi={hindi}
        onNavigate={navigate}
      />
    </div>
  );
}