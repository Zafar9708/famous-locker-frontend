import { useEffect, useState } from "react";

export default function useDashboardRead(
  api,
  path,
  query,
  revision = 0
) {
  const key = JSON.stringify(query);

  const [result, setResult] = useState(null);

  const current =
    result?.api === api &&
    result.path === path &&
    result.key === key &&
    result.revision === revision;

  useEffect(() => {
    const controller = new AbortController();

    let active = true;

    const base = {
      api,
      path,
      key,
      revision,
    };

    Promise.resolve()
      .then(() =>
        api(path, {
          query: JSON.parse(key),
          signal: controller.signal,
        })
      )
      .then((response) => {
        if (!response?.data) {
          throw new Error("Invalid server response");
        }

        if (active) {
          setResult({
            ...base,
            data: response.data,
            error: "",
          });
        }
      })
      .catch((error) => {
        if (active) {
          setResult({
            ...base,
            data: null,
            error: error.message || "Unable to load data",
          });
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [api, path, key, revision]);

  return current
    ? {
        data: result.data,
        error: result.error,
        loading: false,
      }
    : {
        data: null,
        error: "",
        loading: true,
      };
}