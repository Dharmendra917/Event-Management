import { useEffect, useState } from "react";
import { eventApi } from "../../lib/eventApi.js";

export function usePublicEvent(slug) {
  const [result, setResult] = useState({
    slug: null,
    event: null,
    loading: true,
    error: "",
  });

  useEffect(() => {
    let cancelled = false;
    eventApi
      .getPublic(slug)
      .then((data) => {
        if (!cancelled) {
          setResult({ slug, event: data, loading: false, error: "" });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setResult({
            slug,
            event: null,
            loading: false,
            error: err.message || "Event not found",
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (result.slug !== slug) {
    return { event: null, loading: true, error: "" };
  }

  return {
    event: result.event,
    loading: result.loading,
    error: result.error,
  };
}
