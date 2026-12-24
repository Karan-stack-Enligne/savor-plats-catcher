import { useCallback, useEffect, useState } from "react";

export type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string; httpStatus?: number }
  | { status: "success"; data: T };

class HttpError extends Error {
  constructor(public httpStatus: number) {
    super(`Request failed with status ${httpStatus}`);
  }
}

/**
 * Loads JSON from a URL and reports where the request is: loading, error or success.
 * Pass `null` when there is nothing to load yet (the state stays "idle").
 * `retry` runs the same request again, for the "Try again" buttons.
 */
export function useFetch<T>(url: string | null) {
  const [state, setState] = useState<FetchState<T>>(
    url ? { status: "loading" } : { status: "idle" },
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!url) {
      setState({ status: "idle" });
      return;
    }

    // Lets us cancel the request if the screen changes before the answer arrives.
    const controller = new AbortController();

    async function load(requestUrl: string) {
      setState({ status: "loading" });
      try {
        const response = await fetch(requestUrl, { signal: controller.signal });
        if (!response.ok) throw new HttpError(response.status);
        const data = (await response.json()) as T;
        setState({ status: "success", data });
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof HttpError) {
          setState({
            status: "error",
            message: "The weather service could not answer this request.",
            httpStatus: error.httpStatus,
          });
        } else if (!navigator.onLine) {
          setState({ status: "error", message: "You are offline. Reconnect and try again." });
        } else {
          setState({ status: "error", message: "The weather service could not be reached." });
        }
      }
    }

    void load(url);
    return () => controller.abort();
  }, [url, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  return { state, retry };
}
