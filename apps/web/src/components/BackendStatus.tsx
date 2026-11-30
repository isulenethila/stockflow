"use client";

import { useState } from "react";

export default function BackendStatus() {
  const [message, setMessage] = useState("Not checked yet.");
  const [loading, setLoading] = useState(false);

  async function checkBackend() {
    setLoading(true);
    setMessage("Connecting...");

    try {
      const response = await fetch(
        "http://127.0.0.1:4100/api/v1/health"
      );

      if (!response.ok) {
        throw new Error(`Backend returned HTTP ${response.status}`);
      }

      const data = await response.json();

      if (data.status !== "ok" || data.service !== "stockflow-api") {
        throw new Error("Unexpected backend response.");
      }

      setMessage("Connected to StockFlow API.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Connection failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8 rounded-lg border border-slate-300 p-5">
      <h2 className="text-xl font-semibold">Backend connection</h2>

      <p role="status" className="mt-3">
        {message}
      </p>

      <button
        type="button"
        onClick={checkBackend}
        disabled={loading}
        className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Checking..." : "Check backend"}
      </button>
    </section>
  );
}