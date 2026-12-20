import React from "react";

import LiveNetwork from "../../../features/LiveNetwork.jsx";

import SuperDistributorStats from "../components/SuperDistributorStats.jsx";

import "../styles/super-distributors.css";

const pageConfig = {
  title: "Super Distributors",

  description:
    "Manage super distributor accounts and recorded financial performance.",

  addLabel:
    "Add Super Distributor",

  directoryTitle:
    "Super Distributor directory",

  exportFilename:
    "super-distributors.xlsx",

  Summary:
    SuperDistributorStats,
};

export default function SuperDistributorsPage({
  ctx,
}) {
  return (
    <div className="sd-workspace">

      <LiveNetwork
        ctx={ctx}
        forcedRole="Super Distributor"
        pageConfig={pageConfig}
      />

    </div>
  );
}