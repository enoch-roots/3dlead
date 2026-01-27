"use client";

import { useState, useEffect } from "react";

interface SchemaMapping {
  fieldKey: string;
  ghlCustomFieldId: string;
  createdAt: string;
}

interface SchemaStatus {
  locationId: string;
  mappedFields: SchemaMapping[];
  missingFields: string[];
  isComplete: boolean;
}

interface BootstrapResult {
  success: boolean;
  locationId: string;
  summary: {
    foldersCreated?: string[];
    foldersExisting?: string[];
    created: string[];
    existing: string[];
    errors: Array<{ fieldKey: string; error: string }>;
  };
  totalFields: number;
}

export default function AdminSettingsPage() {
  const [status, setStatus] = useState<SchemaStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastResult, setLastResult] = useState<BootstrapResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/ghl-bootstrap");
      const data = await response.json();
      if (data.success) {
        setStatus(data.data);
      } else {
        setError(data.message || "Failed to fetch status");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setError(null);
    setLastResult(null);
    try {
      const response = await fetch("/api/admin/ghl-bootstrap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (data.success) {
        setLastResult(data.data);
        // Refresh status after sync
        await fetchStatus();
      } else {
        setError(data.message || "Bootstrap failed");
        if (data.data) {
          setLastResult(data.data);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-white mb-2">
            GHL Settings
            </h1>
            <p className="text-brand-300">
              Configure GoHighLevel integration and sync CRM schema.
            </p>
          </div>

          {/* GHL Connection Card */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-brand-800/80 to-brand-900/70 backdrop-blur-md p-6 shadow-[0_8px_50px_rgba(0,0,0,0.4)] mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500/30 to-brand-600/20 border border-brand-400/30 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-brand-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  GoHighLevel Connection
                </h2>
                <p className="text-sm text-brand-400">
                  Sync custom fields for demo tracking
                </p>
              </div>
            </div>

            {/* Status Section */}
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-6 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : error && !status ? (
              <div className="p-4 rounded-xl bg-red-500/20 border border-red-400/30 mb-4">
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            ) : status ? (
              <div className="space-y-4">
                {/* Location ID */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-brand-950/50 border border-white/5">
                  <span className="text-sm text-brand-300">Location ID</span>
                  <code className="text-sm text-brand-200 font-mono">
                    {status.locationId}
                  </code>
                </div>

                {/* Status Badge */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-brand-950/50 border border-white/5">
                  <span className="text-sm text-brand-300">Schema Status</span>
                  {status.isComplete ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Complete
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-300 border border-amber-400/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      {status.missingFields.length} fields missing
                    </span>
                  )}
                </div>

                {/* Field Mappings */}
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-brand-200">
                    Custom Field Mappings
                  </h3>
                  <div className="rounded-xl bg-brand-950/50 border border-white/5 divide-y divide-white/5">
                    {status.mappedFields.length > 0 ? (
                      status.mappedFields.map((field) => (
                        <div
                          key={field.fieldKey}
                          className="flex items-center justify-between p-3"
                        >
                          <code className="text-xs text-brand-300 font-mono">
                            {field.fieldKey}
                          </code>
                          <div className="flex items-center gap-2">
                            <code className="text-xs text-brand-500 font-mono">
                              {field.ghlCustomFieldId.slice(0, 12)}...
                            </code>
                            <svg
                              className="w-4 h-4 text-emerald-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-sm text-brand-500">
                        No fields mapped yet. Click &quot;Sync CRM Schema&quot; to
                        set up.
                      </div>
                    )}

                    {/* Missing fields */}
                    {status.missingFields.map((fieldKey) => (
                      <div
                        key={fieldKey}
                        className="flex items-center justify-between p-3"
                      >
                        <code className="text-xs text-brand-400 font-mono">
                          {fieldKey}
                        </code>
                        <span className="text-xs text-amber-400">Missing</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Sync Button */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <button
                onClick={handleSync}
                disabled={syncing}
                className={`w-full py-3 px-6 rounded-xl font-bold text-sm transition-all duration-300 ${
                  syncing
                    ? "bg-brand-700/50 text-brand-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-brand-500 to-brand-600 text-white hover:shadow-[0_4px_20px_rgba(99,99,216,0.4)] hover:scale-[1.01] active:scale-[0.99]"
                }`}
              >
                {syncing ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Syncing...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Sync CRM Schema
                  </span>
                )}
              </button>
              <p className="text-center text-xs text-brand-500 mt-2">
                This will create missing custom fields in GoHighLevel.
              </p>
            </div>
          </div>

          {/* Last Sync Result */}
          {lastResult && (
            <div
              className={`rounded-2xl border p-6 ${
                lastResult.success
                  ? "border-emerald-400/30 bg-emerald-500/10"
                  : "border-red-400/30 bg-red-500/10"
              }`}
            >
              <h3
                className={`font-semibold mb-4 ${
                  lastResult.success ? "text-emerald-300" : "text-red-300"
                }`}
              >
                {lastResult.success ? "Sync Completed" : "Sync Had Errors"}
              </h3>

              <div className="space-y-3 text-sm">
                {/* Folders */}
                {(lastResult.summary.foldersCreated?.length || 0) > 0 && (
                  <div>
                    <span className="text-cyan-400 font-medium">
                      Folders Created ({lastResult.summary.foldersCreated?.length}):
                    </span>
                    <ul className="mt-1 space-y-0.5">
                      {lastResult.summary.foldersCreated?.map((name) => (
                        <li key={name} className="text-cyan-300/80 pl-4">
                          📁 {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(lastResult.summary.foldersExisting?.length || 0) > 0 && (
                  <div>
                    <span className="text-brand-300 font-medium">
                      Folders Already Existed ({lastResult.summary.foldersExisting?.length}):
                    </span>
                    <ul className="mt-1 space-y-0.5">
                      {lastResult.summary.foldersExisting?.map((name) => (
                        <li key={name} className="text-brand-400 pl-4">
                          📁 {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Fields */}
                {lastResult.summary.created.length > 0 && (
                  <div>
                    <span className="text-emerald-400 font-medium">
                      Fields Created ({lastResult.summary.created.length}):
                    </span>
                    <ul className="mt-1 space-y-0.5">
                      {lastResult.summary.created.map((key) => (
                        <li key={key} className="text-emerald-300/80 pl-4">
                          • {key}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {lastResult.summary.existing.length > 0 && (
                  <div>
                    <span className="text-brand-300 font-medium">
                      Fields Already Existed ({lastResult.summary.existing.length}):
                    </span>
                    <ul className="mt-1 space-y-0.5">
                      {lastResult.summary.existing.map((key) => (
                        <li key={key} className="text-brand-400 pl-4">
                          • {key}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {lastResult.summary.errors.length > 0 && (
                  <div>
                    <span className="text-red-400 font-medium">
                      Errors ({lastResult.summary.errors.length}):
                    </span>
                    <ul className="mt-1 space-y-0.5">
                      {lastResult.summary.errors.map((err, i) => (
                        <li key={i} className="text-red-300/80 pl-4">
                          • {err.fieldKey}: {err.error}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

        {/* Error display */}
        {error && status && (
          <div className="mt-4 p-4 rounded-xl bg-red-500/20 border border-red-400/30">
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
