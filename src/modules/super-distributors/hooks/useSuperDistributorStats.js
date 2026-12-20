import {
  useEffect,
  useState,
} from "react";

import {
  loadSuperDistributorStats,
} from "../services/superDistributorApi.js";

export function useSuperDistributorStats(
  api,
  refreshKey
) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    let active = true;

    loadSuperDistributorStats(
      api,
      controller.signal
    )
      .then((data) => {
        if (active) {
          setResult({
            api,
            refreshKey,
            data,
            error: "",
          });
        }
      })
      .catch((error) => {
        if (active) {
          setResult({
            api,
            refreshKey,
            data: null,

            error:
              error.message ||
              "Could not load account counts.",
          });
        }
      });

    return () => {
      active = false;
      controller.abort();
    };

  }, [api, refreshKey]);

  return result?.api === api &&
    result?.refreshKey === refreshKey
    ? result
    : {
        data: null,
        error: "",
      };
}