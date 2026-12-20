
import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { RefreshCw, WifiOff } from "lucide-react";

import apiClient from "../../services/apiClient";
import LoadingScreen from "./LoadingScreen";

interface ServerConnectionGuardProps {
  children: ReactNode;
}

type ConnectionStatus = "checking" | "connected" | "offline";

function ServerConnectionGuard({
  children,
}: ServerConnectionGuardProps) {
  const [status, setStatus] = useState<ConnectionStatus>("checking");
  const [retryKey, setRetryKey] = useState(0);

  const retryConnection = useCallback(() => {
    setStatus("checking");
    setRetryKey((current) => current + 1);
  }, []);

  useEffect(() => {
    let isActive = true;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const checkConnection = async () => {
      let isConnected = false;

      try {
        await apiClient.get("/health");

        isConnected = true;

        if (isActive) {
          setStatus("connected");
        }
      } catch {
        if (isActive) {
          setStatus("offline");
        }
      }

      if (isActive) {
        timeoutId = setTimeout(
          checkConnection,
          isConnected ? 20000 : 5000
        );
      }
    };

    void checkConnection();

    return () => {
      isActive = false;

      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [retryKey]);

  // Initial connection screen
  if (status === "checking") {
    return (
      <LoadingScreen
        title="Connecting to TourFlow"
        description="We're establishing a secure connection to our server. Please wait a moment."
      />
    );
  }

  // Server unavailable screen
  if (status === "offline") {
    return (
      <main
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7F7] px-5 py-12 transition-colors duration-300 dark:bg-[#0B1422]"
        role="alert"
      >
        {/* Ambient background */}
        <div
          className="pointer-events-none absolute -left-20 -top-20 size-80 rounded-full bg-[#78B5C0]/15 blur-3xl dark:bg-[#78B5C0]/10"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -bottom-20 -right-20 size-80 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15"
          aria-hidden="true"
        />

        {/* Connection error card */}
        <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-[0_20px_60px_rgba(20,36,61,0.08)] backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/30 sm:p-12">
          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#367F91]/10 bg-[#367F91]/10 text-[#367F91] dark:border-slate-700 dark:bg-slate-800 dark:text-[#8BCBD5]">
            <WifiOff size={36} strokeWidth={1.7} />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#367F91] dark:text-[#8BCBD5]">
            TourFlow
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
            Server temporarily unavailable
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#53616A] dark:text-slate-300">
            We can't connect to the TourFlow server right now.
            Please check your connection or try again in a moment.
          </p>

          <button
            type="button"
            onClick={retryConnection}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#367F91] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#263F59] focus:outline-none focus:ring-4 focus:ring-[#78B5C0]/40 dark:bg-[#367F91] dark:hover:bg-[#438FA0]"
          >
            <RefreshCw size={17} />
            Try again
          </button>

          <p className="mt-6 text-xs text-[#53616A] dark:text-slate-400">
            TourFlow will automatically retry the connection.
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}

export default ServerConnectionGuard;
