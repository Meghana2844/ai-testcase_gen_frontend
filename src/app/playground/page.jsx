"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import Navbar from "../../../components/Navbar";
import { createSourceCode } from "../api/testcaseService"; // 👈 updated import

export default function Page() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [output, setOutput] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState([]);

  const generateEdgeCases = async () => {
    setLoading(true);

    try {
      const data = await createSourceCode({
        code_text: code,   // 👈 matches Django model
        language: language,
      });

      // 👇 depends on your serializer
      setOutput(data.test_cases || []);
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

      <div className="flex h-screen bg-black text-white">

        {/* LEFT PANEL */}
        <section className="flex-1 pt-22 flex flex-col ">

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

          <Editor
            height="100%"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value)}
            className="pt-4"
          />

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

                {/* ✅ SAFE RENDERING */}
                {Array.isArray(output) ? (
                  output.map((testcase, index) => (
                    <div key={index} className="mb-4">
                      <h3>Title: {testcase.test_title}</h3>
                      <p>{testcase.test_description}</p>
                      <p><strong>Input:</strong> {testcase.test_input}</p>
                      <p><strong>Expected:</strong> {testcase.expected_output}</p>
                      <p><strong>Severity:</strong> {testcase.severity_level}</p>
                    </div>
                  ))
                ) : (
                  <p>{output}</p>
                )}

              </div>
            )}
          </div>
        </section>
        <section className="w-80 border-l border-gray-700 pt-22 overflow-auto">
            <h2 className="font-semibold mb-4">History</h2>

  
              <p className="text-gray-500 text-sm">No history yet</p>
  
   
</section>
      </div>
    </>
  );
}