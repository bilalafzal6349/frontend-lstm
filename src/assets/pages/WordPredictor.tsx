import React, { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

// Use environment variable for API endpoint, fallback to localhost for development
const API_ENDPOINT = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const PREDICT_ENDPOINT = `${API_ENDPOINT}/predict`;

const WordPredictor = () => {
  const [inputText, setInputText] = useState("");
  const [prediction, setPrediction] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
  };

  useEffect(() => {
    if (!inputText.trim()) {
      setPrediction("");
      setError("");
      return;
    }

    const controller = new AbortController();
    const debounceId = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `${PREDICT_ENDPOINT}?text=${encodeURIComponent(inputText)}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Prediction service is unavailable");
        }

        const data = await response.json();
        setPrediction(data.next_word || "");
        setError("");
      } catch (err) {
        const errorName =
          err instanceof Error ? err.name : (err as { name?: string })?.name;
        if (errorName === "AbortError") {
          return;
        }
        setPrediction("");
        setError(
          err instanceof Error ? err.message : "Unable to fetch prediction"
        );
      } finally {
        setIsLoading(false);
      }
    }, 350);

    return () => {
      clearTimeout(debounceId);
      controller.abort();
    };
  }, [inputText]);

  const handleApplyPrediction = () => {
    if (!prediction) return;
    setInputText((current) => {
      const trimmed = current.trim();
      const spacer = trimmed ? " " : "";
      return `${trimmed}${spacer}${prediction} `;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-900 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl space-y-8 rounded-3xl bg-white/5 p-10 shadow-2xl backdrop-blur">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold text-white">Word Predictor</h1>
          <p className="text-gray-300">
            Type a phrase and watch the next word appear instantly.
          </p>
        </div>
        <div className="space-y-4">
          <div className="relative">
            <Input
              placeholder="Enter your text here..."
              value={inputText}
              onChange={handleInputChange}
              className="w-full p-4 pr-32 bg-white/10 text-white placeholder-gray-400 border-none focus:ring-2 focus:ring-purple-500"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-purple-100">
              {inputText.trim()
                ? isLoading
                  ? "Predicting..."
                  : prediction || "No match"
                : "Start typing"}
            </span>
          </div>
          <Button
            onClick={handleApplyPrediction}
            disabled={!prediction}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Insert Suggested Word
          </Button>
        </div>
        <div className="rounded-2xl bg-white/10 p-6 text-center">
          <p className="text-sm uppercase tracking-wide text-gray-300">
            Live next-word preview
          </p>
          <p className="text-2xl font-semibold text-purple-100 mt-2 min-h-[2.5rem]">
            {prediction || (inputText ? "…" : "Waiting for input")}
          </p>
          {error && (
            <p className="mt-2 text-sm text-red-200">
              {error}. Trying again as you type…
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default WordPredictor;

