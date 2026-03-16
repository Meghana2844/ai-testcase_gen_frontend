"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import Navbar from "../../../components/Navbar";

export default function Page() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [output, setOutput] = useState([]);
  const [loading, setLoading] = useState(false);
  

  const generateEdgeCases = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/v1/generate-testcases/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          code: code,
          language: language
        })
      });

      const data = await res.json();
      setOutput(data.test_cases);
    } catch (err) {
      setOutput("Error generating edge cases");
    }

    setLoading(false);
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <>
    <Navbar bgcolor = {"bg-gray-800"}/>
    
    <div className="flex h-screen bg-black text-white">

      {/* LEFT PANEL */}
      <section className="flex-1 pt-22 flex flex-col ">

        {/* Top Toolbar */}
        <div className="flex items-center justify-between pt-2 ">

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

        {/* Monaco Editor */}
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value)}
          className="pt-4"
        />

        {/* Generate Button */}
        <div className="p-4 ">
          <button
            onClick={generateEdgeCases}
            className="bg-mauve-600 text-white px-6 py-2 rounded-lg hover:bg-mauve-700"
          >
            Generate Edge Cases
          </button>
        </div>

      </section>

      {/* RIGHT PANEL */}
      <section className="flex-1 flex flex-col pt-22">
   <div className="flex items-center justify-between pt-2">

          <h2 className="font-semibold pl-2">Output</h2>

        </div>
        <div className="p-4 flex-1 overflow-auto">

          {loading ? (
            <p className="text-gray-500">Generating edge cases...</p>
          ) : (
            <div className="bg-black text-green-400 p-4 rounded-lg">
             {Object.values(output).map((testcase, index) => (
                <div key={index}>
                  <h3>Title: {testcase.title}</h3>
                  <p>{testcase.description}</p>
                  <p><strong>Expected:</strong> {testcase.expected_output}</p>
                  <p><strong>Severity:</strong> {testcase.severity}</p>
                </div>
              ))}
            </div>
          )}

        </div>

      </section>

    </div>
    </>
  );
}