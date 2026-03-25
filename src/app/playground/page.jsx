"use client";

import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import Navbar from "../../../components/Navbar";
import { createSourceCode, getHistory } from "../api/testcaseService";

export default function Page() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [output, setOutput] = useState([]);
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState([]); // ✅ history state
  const [selectedHistory, setSelectedHistory] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  // ✅ Fetch history on load
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getHistory();
        setHistory(data || []);
      } catch (err) {
        console.error(err);
        setHistory([]);
      }
    };

    fetchHistory();
  }, []);

  // ✅ Generate + refresh history
  const generateEdgeCases = async () => {
    setLoading(true);

    try {
      const data = await createSourceCode({
        code_text: code,
        language: language,
      });

      setOutput(data.test_cases || []);

      // 🔥 refresh history after generation
      const updatedHistory = await getHistory();
      setHistory(updatedHistory || []);

    } catch (err) {
      setOutput("Error generating edge cases");
    }

    setLoading(false);
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(JSON.stringify(output, null, 2));
  };

  return (
    <>
      <Navbar bgcolor={"bg-gray-800"} />
    <div className="absolute top-24 right-4 z-50">
  <button
    onClick={() => setShowHistory(!showHistory)}
    className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow hover:bg-gray-700"
  >
    {showHistory ? "Close History" : "View History"}
  </button>
</div>
      <div className="flex h-screen bg-black text-white">

        {/* LEFT PANEL */}
        <section className="flex-1 pt-22 flex flex-col">

          <div className="flex items-center justify-between pt-2">
            <h2 className="font-semibold pl-2">Code</h2>

            <select
              className="border rounded px-2 py-1 text-sm bg-gray-800 text-white"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
            </select>
          </div>

          <Editor
            height="100%"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value)}
            className="pt-4"
          />

          <div className="p-4">
            <button
              onClick={generateEdgeCases}
              className="bg-mauve-600 text-white px-6 py-2 rounded-lg hover:bg-mauve-700"
            >
              Generate Edge Cases
            </button>
          </div>
        </section>

        {/* OUTPUT PANEL */}
        <div className="pt-23 p-6 flex-1 overflow-auto">
          <h2 className="font-semibold p-2">Output</h2>
  {loading ? (
    <p className="text-gray-400 animate-pulse">
      Generating edge cases...
    </p>
  ) : (
    <div className="space-y-4">

      {Array.isArray(output) ? (
        output.map((testcase, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-gray-700 rounded-xl p-4 shadow-md hover:shadow-lg transition"
          >
            {/* Title + Severity */}
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-white">
                {testcase.test_title}
              </h3>

              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  testcase.severity_level === "high"
                    ? "bg-red-600"
                    : testcase.severity_level === "medium"
                    ? "bg-yellow-500 text-black"
                    : "bg-green-600"
                }`}
              >
                {testcase.severity_level}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-300 mb-3">
              {testcase.test_description}
            </p>

            {/* Input */}
            <div className="mb-2">
              <p className="text-xs text-gray-400 mb-1">Input</p>
              <div className="bg-black text-green-400 p-2 rounded text-sm font-mono overflow-x-auto">
                {testcase.test_input || "N/A"}
              </div>
            </div>

            {/* Expected Output */}
            <div>
              <p className="text-xs text-gray-400 mb-1">Expected Output</p>
              <div className="bg-black text-blue-400 p-2 rounded text-sm font-mono overflow-x-auto">
                {testcase.expected_output || "N/A"}
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="bg-red-900 text-red-300 p-4 rounded-lg">
          {output}
        </div>
      )}

    </div>
  )}
</div>

        {/* HISTORY DRAWER */}
<div
  className={`fixed top-0 right-0 h-full w-80 bg-black border-l border-gray-700 p-4 overflow-auto transform transition-transform duration-300 z-40 ${
    showHistory ? "translate-x-0" : "translate-x-full"
  }`}
>
  <h2 className="font-semibold mb-4 mt-24">History</h2>

  {Array.isArray(history) && history.length > 0 ? (
    history.map((item, index) => (
      <div
        key={item.id}
        className="mb-3 p-3 bg-gray-900 rounded hover:bg-gray-800"
      >
        <p className="text-sm text-gray-400">{item.language}</p>

        <p className="text-xs truncate text-gray-300">
          {item.code_text}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          {new Date(item.created_at).toLocaleString()}
        </p>

        <button
          onClick={() => {
            setCode(item.code_text);
            setOutput(item.test_cases || []);
            setLanguage(item.language);
            setShowHistory(false); // 🔥 auto close after select
          }}
          className="mt-2 text-xs bg-blue-600 px-3 py-1 rounded"
        >
          Load
        </button>
      </div>
    ))
  ) : (
    <p className="text-gray-500 text-sm">No history yet</p>
  )}
</div>

      </div>
    </>
  );
}