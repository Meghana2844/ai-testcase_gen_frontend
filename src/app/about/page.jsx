"use client"

import Navbar from "../../../components/Navbar";

export default function About() {
  return (
   
   <>
   <Navbar />
    <main className="relative h-screen flex items-center">
      
      
      <div
        className="z-0 absolute inset-0 bg-cover bg-center opacity-50 transform scale-x-[-1]"
        style={{ backgroundImage: "url('/nueve_bg.jpeg')" }}
      />

      <div className="z-10 backdrop-blur-md ml-8 rounded-xl max-w-2xl">
        <p className="text-mauve-700 text-5xl font-bold ml-4 mt-10 leading-tight">
          Intelligent  
          <br />
          edge-case detection for
          <br />
         stronger and more reliable code.
        </p>

        
        <p className="ml-4 mt-6 text-lg text-gray-900 leading-relaxed">
          Our platform analyzes code snippets to uncover rare execution paths,
          unexpected input scenarios, and boundary conditions that traditional
          testing often overlooks. By identifying these hidden risks early,
          developers can build resilient applications that perform reliably
          under real-world complexity.
        </p>
        <div className="ml-4 mt-8 flex gap-4">
  <button className="bg-mauve-600 text-white px-6 py-3 rounded-lg hover:bg-mauve-700 transition">
    Try Analyzer
  </button>
  <button className="border border-mauve-600 text-mauve-700 px-6 py-3 rounded-lg hover:bg-mauve-50 transition">
    View Demo
  </button>
</div>

      </div>

    </main>
     </>
  );
}