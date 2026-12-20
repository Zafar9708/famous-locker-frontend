import React from "react";

import SuperDistributorsPage from "./modules/super-distributors/pages/SuperDistributorsPage.jsx";

import LiveEmi from "./features/LiveEmi.jsx";
import LiveCatalogue from "./features/LiveCatalogue.jsx";
import CustomerMobileVerification from "./features/CustomerMobileVerification.jsx";

import { LanguageContext } from "./features/i18n.jsx";
import { CompletionTools } from "./features/CompletionTools.jsx";

import Analytics from "./features/Analytics.jsx";

import {
  Cashbook,
  AuditPage,
} from "./features/BusinessTools.jsx";

import {
  SaleWizard,
  LoanInstallments,
  LoanCollections,
} from "./features/LoanViews.jsx";

import {
  ErrorBoundary,
  Forbidden,
} from "./features/WorkspaceTools.jsx";

import Dashboard from "./pages/Dashboard.jsx";

import {
  Workspace,
} from "./layouts/Workspace.jsx";

import {
  Customers,
  CustomerForm,
  Details,
} from "./pages/Customers.jsx";

import {
  Products,
  ProductDetails,
  ProductForm,
  Inventory,
} from "./pages/Products.jsx";

import LiveNetwork, {
  NetworkSecurity,
  OwnKycDocuments,
} from "./features/LiveNetwork.jsx";

import {
  Network,
} from "./pages/Network.jsx";

import {
  Codes,
  History,
  Wallet,
} from "./pages/Finance.jsx";

import {
  Support,
  Notifications,
  Profile,
  CustomerPortal,
  ProviderPage,
} from "./pages/Account.jsx";

import {
  Button,
} from "./components/UI.jsx";

import {
  canPage,
  nav,
  aliases,
} from "./services/workspace.js";

/* ======================================================
   READ CURRENT ROUTE
====================================================== */

function readRoute() {
  const [p, id] = window.location.hash
    .slice(1)
    .replace(/^\//, "")
    .split("/");

  return {
    page: p || "home",
    selected: id || null,
  };
}

/* ======================================================
   MAIN WORKSPACE
====================================================== */

export default function WorkspaceView({
  actor,
  s,
  data,
  execute,
  logout,
  mode = "local",
  busy = false,
  router,
  adminApi,
  networkApi,
  catalogApi,
  portalApi,
  emiApi,
  refreshWorkspace,
}) {

  /* ====================================================
     STATE MANAGEMENT
  ==================================================== */

  const [localRoute, setRoute] =
    React.useState(readRoute);

  const [message, setMessage] =
    React.useState("");

  const route = router?.route || localRoute;

  const hasRouter = Boolean(router);

  /* ====================================================
     HASH ROUTING
  ==================================================== */

  React.useEffect(() => {
    if (hasRouter) return;

    const handleHashChange = () => {
      setRoute(readRoute());
    };

    window.addEventListener(
      "hashchange",
      handleHashChange
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };

  }, [hasRouter]);

  /* ====================================================
     PROTECTED NAVIGATION
  ==================================================== */

  const go = (
    page,
    selected = null
  ) => {
    if (!canPage(actor, page)) {
      setMessage(
        "This page is not available for your role."
      );

      return;
    }

    if (router) {
      router.go(page, selected);
    } else {
      setRoute({
        page,
        selected,
      });

      window.location.hash =
        page +
        (selected ? "/" + selected : "");
    }

    window.scrollTo(0, 0);
  };

  /* ====================================================
     ACTION EXECUTION
  ==================================================== */

  const pending = React.useRef(false);

  const run = async (
    name,
    payload,
    done
  ) => {
    if (pending.current) {
      return false;
    }

    pending.current = true;

    try {
      await execute(name, payload);

      done?.();

      return true;
    } catch (error) {
      setMessage(
        error.message || "Request failed"
      );

      return false;
    } finally {
      pending.current = false;
    }
  };

  /* ====================================================
     ESCAPE KEY HANDLING
  ==================================================== */

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMessage("");
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, []);

  /* ====================================================
     ROUTE AUTHORIZATION
  ==================================================== */

  const known =
    Object.values(nav)
      .flat()
      .includes(route.page) ||
    Object.hasOwn(
      aliases,
      route.page
    );

  const page = canPage(
    actor,
    route.page
  )
    ? route.page
    : known
      ? "forbidden"
      : "notFound";

  const selected = route.selected;

  /* ====================================================
     COMMON WORKSPACE CONTEXT
  ==================================================== */

  const ctx = {
    actor,
    s,
    data,
    page,
    selected,
    go,
    run,
    notice: setMessage,
    logout,
    mode,
    busy,
    adminApi,
    networkApi,
    catalogApi,
    portalApi,
    emiApi,
    refreshWorkspace,
  };

  let View = Dashboard;

  const props = {
    ctx,
  };

  /* ====================================================
     FORBIDDEN / NOT FOUND PAGE
  ==================================================== */

  if (
    page === "forbidden" ||
    page === "notFound"
  ) {
    View = Forbidden;
  }

  /* ====================================================
     CUSTOMER AND DEVICE ROUTES
  ==================================================== */

  else if (
    [
      "customers",
      "devices",
      "locked",
      "pending",
      "active",
      "removed",
    ].includes(page)
  ) {
    View = Customers;
  }

  else if (page === "details") {
    View = Details;
  }

  else if (
    page === "add" ||
    page === "customerEdit"
  ) {
    View = CustomerForm;

    props.editing =
      page === "customerEdit";
  }

  /* ====================================================
     PRODUCT ROUTES
  ==================================================== */

  else if (
    page === "products" ||
    page === "tvproducts"
  ) {
    View = Products;

    if (page === "tvproducts") {
      props.ctx = {
        ...ctx,
        selected: "TV",
      };
    }
  }

  else if (page === "product") {
    View = ProductDetails;
  }

  else if (
    page === "productAdd" ||
    page === "productEdit"
  ) {
    View = ProductForm;

    props.editing =
      page === "productEdit";
  }

  /* ====================================================
     INVENTORY
  ==================================================== */

  else if (page === "inventory") {
    View = Inventory;
  }

  /* ====================================================
     SUPER DISTRIBUTORS
  ==================================================== */

  else if (
    page === "superdistributors" &&
    mode === "live"
  ) {
    View = SuperDistributorsPage;
  }

  /* ====================================================
     DISTRIBUTION NETWORK AND STAFF
  ==================================================== */

  else if (
    [
      "network",
      "staff",
      "superdistributors",
      "distributors",
      "retailers",
    ].includes(page)
  ) {
    View = mode==='live'?LiveNetwork:Network;

    props.staff =
      page === "staff";

    props.forcedRole = {
      superdistributors: "Super Distributor",
      distributors: "Distributor",
      retailers: "Retailer",
    }[page];
  }

  /* ====================================================
     EMI SALES
  ==================================================== */

  else if (page === "sales") {
    View = mode==='live'?LiveEmi:SaleWizard;
  }

  /* ====================================================
     LOANS AND INSTALLMENTS
  ==================================================== */

  else if (
    page === "installments" ||
    page === "loan"
  ) {
    View =
      mode === "live"
        ? LiveEmi
        : LoanInstallments;
  }

  /* ====================================================
     EMI COLLECTIONS
  ==================================================== */

  else if (
    page === "collections" ||
    page === "payment"
  ) {
    View =
      mode === "live"
        ? LiveEmi
        : LoanCollections;
  }

  /* ====================================================
     FES CODES
  ==================================================== */

  else if (page === "codes") {
    View = Codes;
  }

  /* ====================================================
     TRANSACTION HISTORY
  ==================================================== */

  else if (page === "history") {
    View = History;
  }

  /* ====================================================
     WALLET
  ==================================================== */

  else if (page === "wallet") {
    View = Wallet;
  }

  /* ====================================================
     CUSTOMER SUPPORT
  ==================================================== */

  else if (
    page === "support" ||
    page === "feedback"
  ) {
    View = Support;
  }

  /* ====================================================
     NOTIFICATIONS
  ==================================================== */

  else if (page === "notifications") {
    View = Notifications;
  }

  /* ====================================================
     CASHBOOK
  ==================================================== */

  else if (page === "cashbook") {
    View = Cashbook;
  }

  /* ====================================================
     AUDIT LOGS
  ==================================================== */

  else if (page === "audit") {
    View = AuditPage;
  }

  /* ====================================================
     REPORTS AND ANALYTICS
  ==================================================== */

  else if (page === "reports") {
    View = Analytics;
  }

  /* ====================================================
     PROFILE
  ==================================================== */

  else if (page === "profile") {
    View = Profile;
  }

  /* ====================================================
     CUSTOMER PORTAL
  ==================================================== */

  else if (
    [
      "myproducts",
      "payments",
      "receipts",
      "agreement",
    ].includes(page)
  ) {
    View = CustomerPortal;
  }

  /* ====================================================
     DEVICE PROVIDER PAGES
  ==================================================== */

  else if (
    [
      "qr",
      "runningqr",
      "bulklock",
      "bulkunlock",
      "release",
      "iphone",
      "lockmessage",
      "mandate",
      "video",
      "credit",
      "advertisement",
    ].includes(page)
  ) {
    View = ProviderPage;
  }

  /* ====================================================
     BUSINESS SUPPORT VISIBILITY
  ==================================================== */

  const showSupport =
    mode === "live" &&
    [
      "support",
      "feedback",
      "myproducts",
    ].includes(page) &&
    (
      s.support?.phone ||
      s.support?.email ||
      s.support?.hours
    );

  /* ====================================================
     LIVE CATALOGUE VISIBILITY
  ==================================================== */

  const showCatalogue =
    mode === "live" &&
    catalogApi &&
    [
      "Admin",
      "Super Distributor",
      "Distributor",
      "Retailer",
      "Staff",
    ].includes(actor.role) &&
    [
      "customers",
      "details",
      "products",
      "inventory",
      "product",
    ].includes(page);

  /* ====================================================
     COMPLETION TOOLS VISIBILITY
  ==================================================== */

  const showCompletionTools = !(
    mode === "live" &&
    [
      "sales",
      "installments",
      "loan",
      "collections",
      "payment",
    ].includes(page)
  );

  /* ====================================================
     MAIN WORKSPACE RENDER
  ==================================================== */

  return (
    <LanguageContext.Provider
      value={
        data.settings?.[actor.id]?.language ||
        "English"
      }
    >

      <Workspace ctx={ctx}>

        {/* Global saving indicator */}

        {busy && (
          <div
            className="fc-busy"
            role="status"
          >
            Saving changes…
          </div>
        )}

        <ErrorBoundary
          key={`${actor.id}:${page}:${selected || ""}`}
        >

          {/* Business support information */}

          {showSupport && (
            <section className="whitepanel">

              <h3>
                Business support
              </h3>

              {s.support.phone && (
                <p>
                  Phone: {s.support.phone}
                </p>
              )}

              {s.support.email && (
                <p>
                  Email: {s.support.email}
                </p>
              )}

              {s.support.hours && (
                <p>
                  Service hours: {s.support.hours}
                </p>
              )}

            </section>
          )}

          {/* Selected page */}

          <View {...props} />

          {/* Customer mobile verification */}

          {mode === "live" &&
            page === "profile" &&
            actor.role === "Customer" &&
            portalApi && (

              <CustomerMobileVerification
                api={portalApi}
                mobile={actor.mobile}
              />

            )}

          {/* Account security and KYC */}

          {mode === "live" &&
            page === "profile" &&
            actor.role !== "Customer" && (

              <>

                <NetworkSecurity
                  api={networkApi}
                />

                {actor.role !== "Admin" && (

                  <OwnKycDocuments
                    api={networkApi}
                    actorId={actor.id}
                  />

                )}

              </>

            )}

          {/* Live catalogue features */}

         {showCatalogue && (
    page === "customers" ? (
        <details className="whitepanel">
            <summary
                style={{
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "var(--navy)",
                    padding: "10px 0"
                }}
            >
                Secure Customer Records & Reports
            </summary>

            <p className="muted">
                Customer verification, private records,
                account activation and report exports.
            </p>

            <LiveCatalogue ctx={ctx} />
        </details>
    ) : (
        <LiveCatalogue ctx={ctx} />
    )
)}

          {/* Additional completion tools */}

          {showCompletionTools && (

            <CompletionTools
              ctx={ctx}
            />

          )}

        </ErrorBoundary>

        {/* Global notification dialog */}

        {message && (

          <div
            className="overlay"
            onClick={() => setMessage("")}
          >

            <section
              className="dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Famous Communication notification"

              onClick={(e) => {
                e.stopPropagation();
              }}
            >

              <h3>
                Famous Communication
              </h3>

              <p>
                {message}
              </p>

              <Button
                onClick={() => setMessage("")}
              >
                Close
              </Button>

            </section>

          </div>

        )}

      </Workspace>

    </LanguageContext.Provider>
  );
}