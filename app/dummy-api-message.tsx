"use client";

import { useEffect, useState } from "react";

type DummyApiResponse = {
  message: string;
  status: string;
};

export function DummyApiMessage() {
  const [data, setData] = useState<DummyApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDummyMessage() {
      try {
        const response = await fetch("/api/dummy");

        if (!response.ok) {
          throw new Error("The dummy API request failed.");
        }

        const nextData = (await response.json()) as DummyApiResponse;
        setData(nextData);
      } catch (nextError) {
        setError(
          nextError instanceof Error
            ? nextError.message
            : "Something went wrong.",
        );
      }
    }

    loadDummyMessage();
  }, []);

  return (
    <div className="mb-8 rounded-lg border border-gray-200 bg-gray-50 px-5 py-4 text-center">
      <p className="text-sm font-semibold text-gray-500">Dummy API response</p>
      <p className="mt-2 text-lg text-gray-800">
        {error ?? data?.message ?? "Loading..."}
      </p>
      {data ? (
        <p className="mt-1 text-sm text-gray-500">Status: {data.status}</p>
      ) : null}
    </div>
  );
}
