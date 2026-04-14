import React from "react";
import Navbar from "../../../components/Navbar";

export default function DocsPage() {
  return (
    <>
      <Navbar bgcolor={"bg-gray-800"} />

      <div className="flex min-h-screen bg-black text-white pt-20">

        {/* LEFT SIDEBAR */}
        <aside className="w-64 hidden md:block border-r border-gray-800 p-6 sticky top-20 h-screen overflow-y-auto">
          <h2 className="text-xl font-bold mb-6 text-blue-400 italic">EdgeLab Docs</h2>

          <nav className="space-y-4 text-sm">
            <a href="#overview" className="block text-gray-400 hover:text-white transition">Overview</a>
            <a href="#features" className="block text-gray-400 hover:text-white transition">Core Features</a>
            <a href="#installation" className="block text-gray-400 hover:text-white transition">Installation</a>
            <a href="#vscode" className="block text-gray-400 hover:text-white transition">Extension Usage</a>
            <a href="#test-types" className="block text-gray-400 hover:text-white transition">Types of Edge cases</a>
            <a href="#best-practices" className="block text-gray-400 hover:text-white transition">Tips</a>
            <a href="#faq" className="block text-gray-400 hover:text-white transition">FAQs</a>
          </nav>
        </aside>

        
        <main className="flex-1 px-6 md:px-12 py-10 max-w-5xl mx-auto space-y-20">

          <section id="overview" className="scroll-mt-24">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-300 mb-6">
              EdgeLab Documentation
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed">
              EdgeLab is an AI-native testing companion designed to eliminate the "blank page" problem in unit testing. By analyzing your abstract syntax tree (AST), EdgeLab identifies logical vulnerabilities and generates high-fidelity edge cases that traditional fuzzers often miss.
            </p>
          </section>

          <section id="features" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold mb-6 border-l-4 border-blue-500 pl-4">Core Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 border border-gray-800 rounded-xl bg-gray-900/50">
                <h3 className="text-blue-400 font-bold mb-2">Context-Aware Generation</h3>
                <p className="text-sm text-gray-400">Unlike generic LLM prompts, EdgeLab reads your project context to ensure imports and mocks are handled correctly.</p>
              </div>
              <div className="p-4 border border-gray-800 rounded-xl bg-gray-900/50">
                <h3 className="text-blue-400 font-bold mb-2">Severity Ranking</h3>
                <p className="text-sm text-gray-400">Cases are categorized into Low, Medium, and Critical based on potential impact on system stability.</p>
              </div>
              <div className="p-4 border border-gray-800 rounded-xl bg-gray-900/50">
                <h3 className="text-blue-400 font-bold mb-2">Multi-Language Support</h3>
                <p className="text-sm text-gray-400">Full support for TypeScript/JavaScript, Python, and Go, with experimental support for Rust and C++.</p>
              </div>
              <div className="p-4 border border-gray-800 rounded-xl bg-gray-900/50">
                <h3 className="text-blue-400 font-bold mb-2">One-Click Integration</h3>
                <p className="text-sm text-gray-400">Directly inject generated tests into your `__tests__` folder without leaving the editor.</p>
              </div>
            </div>
          </section>

          <section id="installation" className="scroll-mt-24">
            <h1 className="text-4xl font-bold mb-4">Getting Started with EdgeLab</h1>
            <p className="text-gray-400 text-lg">
              Start catching bugs before they hit production. EdgeLab scans your logic and suggests the "what-ifs" you might have missed.
            </p>
            
            <div className="mt-8 grid grid-cols-1 gap-4">
              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
                <div>
                  <p className="font-semibold">Install from Marketplace</p>
                  <p className="text-sm text-gray-500">Search for "EdgeLab" in the VS Code extensions tab and click Install.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
                <div>
                  <p className="font-semibold">Select Your Code</p>
                  <p className="text-sm text-gray-500">Highlight a function, a validation block, or a complex math formula.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
                <div>
                  <p className="font-semibold">Generate & Review</p>
                  <p className="text-sm text-gray-500">Right-click and select <span className="text-blue-400 font-mono">Generate Edge Test cases</span>.</p>
                </div>
              </div>
            </div>
          </section>

          <section id="vscode" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold mb-6 border-l-4 border-blue-500 pl-4">Using the Extension</h2>
            <div className="bg-gray-900/30 border border-gray-800 rounded-lg p-6">
              <ol className="list-decimal list-inside space-y-6 text-gray-300">
                <li>
                  <span className="font-bold text-white">Selection:</span> 
                  <p className="ml-6 mt-1 text-gray-400 text-sm">Highlight the function or class. EdgeLab works best when the entire logic block is selected.</p>
                </li>
                <li>
                  <span className="font-bold text-white">Command Palette:</span> 
                  <p className="ml-6 mt-1 text-gray-400 text-sm">Press <kbd className="bg-gray-700 px-1 rounded text-xs">Ctrl+Shift+P</kbd> and type <span className="text-blue-400">"EdgeLab: Analyze Logic"</span>.</p>
                </li>
                <li>
                  <span className="font-bold text-white">Review Results:</span> 
                  <p className="ml-6 mt-1 text-gray-400 text-sm">A side panel will open showing potential edge cases (e.g., Null inputs, Overflow, Network Latency simulation).</p>
                </li>
              </ol>
            </div>
          </section>
     
          <section id="test-types" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold mb-6">What kind of tests does it find?</h2>
            <div className="space-y-4">
              <div className="border-b border-gray-800 pb-4">
                <h3 className="text-blue-400 font-medium">Boundary Analysis</h3>
                <p className="text-sm text-gray-400">Tests values at the very edge of allowed limits (e.g., exactly 0, maximum integers, empty strings).</p>
              </div>
              <div className="border-b border-gray-800 pb-4">
                <h3 className="text-green-400 font-medium">Null & Undefined Safety</h3>
                <p className="text-sm text-gray-400">Ensures your app doesn't crash when data is missing or API responses are empty.</p>
              </div>
              <div className="border-b border-gray-800 pb-4">
                <h3 className="text-yellow-400 font-medium">Logic Inconsistencies</h3>
                <p className="text-sm text-gray-400">Identifies cases where your <span className="font-mono">if/else</span> branches might overlap or leave gaps.</p>
              </div>
            </div>
          </section>

          {/* PRO TIPS / BEST PRACTICES */}
          <section id="best-practices" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold mb-6">Pro-Tips for Better Results</h2>
            <div className="bg-blue-900/10 border border-blue-800/40 p-6 rounded-xl">
              <ul className="list-disc list-inside space-y-3 text-gray-300">
                <li><span className="text-white font-semibold">Include Type Definitions:</span> If you're using TypeScript, highlight the Interface or Type along with the function for 2x more accurate tests.</li>
                <li><span className="text-white font-semibold">Small Chunks:</span> Don't select a 500-line file. EdgeLab is most powerful when focused on specific logic blocks (10-50 lines).</li>
                <li><span className="text-white font-semibold">Context Matters:</span> If your function relies on an external library, make sure the <span className="font-mono">import</span> statement is visible in your selection.</li>
              </ul>
            </div>
          </section>
          <section id="faq" className="scroll-mt-24 pb-20">
            <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h4 className="text-white mb-2">Is my code sent to a server?</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  By default, EdgeLab uses a secure cloud API to process logic. For Enterprise users, we offer a "Local-Only" mode where nothing ever leaves your machine.
                </p>
              </div>
              <div>
                <h4 className="text-white mb-2">Which languages are supported?</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We currently support JavaScript, TypeScript, Python, and Go. Rust and Java support are currently in Beta.
                </p>
              </div>
            </div>
          </section>

          
          

        </main>
      </div>
    </>
  );
}