"use client";

import { useState, useEffect } from "react";

interface CustomField {
  id: string;
  name: string;
  fieldKey: string;
  dataType: string;
  position: number;
  placeholder?: string;
}

interface ApiResponse {
  success: boolean;
  customFields?: CustomField[];
  message?: string;
  error?: string;
}

export default function CustomFieldsPage() {
  const [fields, setFields] = useState<CustomField[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCustomFields();
  }, []);

  async function fetchCustomFields() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/custom-fields");
      const data: ApiResponse = await response.json();

      if (data.success && data.customFields) {
        setFields(data.customFields);
      } else {
        setError(data.message || data.error || "Failed to fetch custom fields");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">GoHighLevel Custom Fields</h1>
          <button
            onClick={fetchCustomFields}
            disabled={loading}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : fields.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p>No custom fields found</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-400 mb-4">
              Found {fields.length} custom field{fields.length !== 1 ? "s" : ""}
            </p>

            <div className="overflow-hidden rounded-xl border border-white/10">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                      Field Key
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                      Type
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-300">
                      Position
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {fields.map((field) => (
                    <tr
                      key={field.id}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <span className="font-medium">{field.name}</span>
                        {field.placeholder && (
                          <span className="block text-xs text-gray-500 mt-1">
                            {field.placeholder}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <code className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-sm">
                          {field.fieldKey}
                        </code>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs uppercase">
                          {field.dataType}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400">{field.position}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Raw JSON view */}
            <details className="mt-6">
              <summary className="cursor-pointer text-gray-400 hover:text-white transition-colors">
                View Raw JSON
              </summary>
              <pre className="mt-2 p-4 bg-black/30 rounded-lg overflow-auto text-xs text-gray-300">
                {JSON.stringify(fields, null, 2)}
              </pre>
            </details>
          </div>
        )}
      </div>
    </div>
  );
}

