export default function Home() {
  return (
    <main className="h-screen flex p-12">
      
      <section className="flex-1 bg-white flex items-center p-9">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold text-mauve-500">
            Outlier&lt;/&gt;
          </h1>
          <h2 className="text-4xl font-semibold mb-4 text-gray-800">
            Discover edge cases before they break your code.
          </h2>
          <p className="text-lg text-gray-600">
            Outlier is an intelligent platform that analyzes code snippets to detect hidden edge 
            cases and rare execution paths. It helps developers strengthen logic, improve reliability,
             and ensure software performs correctly under extreme and unexpected scenarios.
          </p>
         
        </div>
      </section>

      {/* Right Half — For Image / Illustration */}
      <section className="flex-1 bg-gray-100 flex items-center justify-center">
        <p className="text-gray-400">Image / Illustration Here</p>
      </section>

    </main>
  );
}