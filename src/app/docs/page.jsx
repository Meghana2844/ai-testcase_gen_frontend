import React from 'react';
import Navbar from "../../../components/Navbar";

export default function DocsPage() {
  return (
    <>
    <Navbar bgcolor={"bg-gray-800"} />
    <div className="min-h-screen pt-22 bg-brand-bg text-brand-textMain font-sans selection:bg-brand-primary selection:text-white pb-16  bg-black text-white">
      
     
      <header className="bg-brand-surface py-12 text-center border-b border-brand-border px-4">
        <h3 className="text-4xl md:text-5xl font-bold text-brand-primary mb-3">EdgeLab Documentation</h3>
        <p className="text-brand-textMuted text-lg max-w-2xl mx-auto">
          Instantly generate edge-case tests right inside VS Code.
        </p>
      </header>

 
      <main className="max-w-3xl mx-auto px-6 mt-12 space-y-12">
        

        <section>
          <h2 className="text-2xl font-semibold border-b border-brand-border pb-2 mb-4">Getting Started</h2>
          <p className="leading-relaxed text-brand-textMuted">
            EdgeLab analyzes your code and automatically generates comprehensive edge-case tests to ensure your logic is bulletproof. Here is how to use it in your workflow.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold border-b border-brand-border pb-2 mb-6">How to Generate Test Cases</h2>
          
          <div className="space-y-4">

            <div className="bg-brand-surface border border-brand-border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-medium mb-2 flex items-center">
                <span className="bg-brand-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 shrink-0">1</span>
                Open Your File
              </h3>
              <p className="text-brand-textMuted ml-11">
                Open any supported source code file in your VS Code editor. Ensure the file language is properly detected by VS Code (e.g., TypeScript, Python, JavaScript).
              </p>
            </div>

            <div className="bg-brand-surface border border-brand-border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-medium mb-2 flex items-center">
                <span className="bg-brand-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 shrink-0">2</span>
                Highlight the Code
              </h3>
              <p className="text-brand-textMuted ml-11">
                Click and drag to select the specific function, class, or logic block you want to test. <strong className="text-brand-textMain font-medium">Note:</strong> If you don't select anything, EdgeLab will attempt to use the entire file, which may take longer.
              </p>
            </div>

            <div className="bg-brand-surface border border-brand-border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-medium mb-2 flex items-center">
                <span className="bg-brand-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 shrink-0">3</span>
                Trigger EdgeLab
              </h3>
              <p className="text-brand-textMuted ml-11">
                <strong>Right-click</strong> anywhere on the highlighted code to open the context menu, then click on <code className="bg-black text-emerald-400 px-2 py-1 rounded text-sm font-mono ml-1">EdgeLab: Generate Test Cases</code>. Alternatively, use the Command Palette.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-brand-surface border border-brand-border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-medium mb-2 flex items-center">
                <span className="bg-brand-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3 shrink-0">4</span>
                Review Your Results
              </h3>
              <p className="text-brand-textMuted ml-11">
                A new panel will open on the side of your editor displaying the generated test cases. You will see descriptions, inputs, expected outputs, and severity levels.
              </p>
            </div>

          </div>
        </section>

        {/* Troubleshooting Section */}
        <section>
          <h2 className="text-2xl font-semibold border-b border-brand-border pb-2 mb-6">Troubleshooting</h2>
          
          <div className="bg-red-500/10 border-l-4 border-red-500 p-5 rounded-r-md">
            <strong className="text-red-400 block mb-1 text-lg">Connection Error / Failed to generate test cases:</strong>
            <p className="text-brand-textMuted text-sm leading-relaxed">
              Ensure your local EdgeLab backend server is running on port 8000, or that you have configured the correct production API URL in your VS Code workspace settings.
            </p>
          </div>
        </section>

      </main>
    </div>
    </>
  );
}