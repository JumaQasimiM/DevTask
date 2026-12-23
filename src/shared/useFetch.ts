import { useEffect, useState, useCallback } from "react";

type UseFetchProps = {
  url: string;
};

export const useFetch = <T>({ url }: UseFetchProps) => {
  const [data, setData] = useState<T[]>([]); // It is a Generic Type, which means we specify the data type when using the Hook.
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const fetchData = useCallback(async () => {
    if (!url) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }

      const json: T[] = await res.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    error,
    loading,
    refetch: fetchData,
  };
};
