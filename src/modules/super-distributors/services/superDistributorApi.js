export async function loadSuperDistributorStats(
  api,
  signal
) {
  const fetchCount = async (status) => {
    const response = await api("/accounts", {
      query: {
        role: "super-distributor",
        page: 1,
        limit: 1,

        ...(status ? { status } : {}),
      },

      signal,
    });

    const total = response?.data?.total;

    if (
      !Number.isSafeInteger(total) ||
      total < 0
    ) {
      throw new Error(
        "Account count is unavailable."
      );
    }

    return total;
  };

  const [
    total,
    active,
    suspended,
  ] = await Promise.all([
    fetchCount(),
    fetchCount("active"),
    fetchCount("suspended"),
  ]);

  return {
    total,
    active,
    suspended,
  };
}