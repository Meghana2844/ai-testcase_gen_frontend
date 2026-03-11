"use client"
export default function About() {
  return (
    <main className="relative h-screen flex items-center">
      
      
      <div
        className="z-0 absolute inset-0 bg-cover bg-center opacity-50 transform scale-x-[-1]"
        style={{ backgroundImage: "url('/nueve_bg.jpeg')" }}
      />

      <div className="z-10 backdrop-blur-md p-10 rounded-xl max-w-2xl">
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
      </div>

    </main>
  );
}