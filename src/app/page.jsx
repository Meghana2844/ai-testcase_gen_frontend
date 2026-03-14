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
            A VS Code extension that inspects your code and generates edge test cases instantly. 
Test boundaries, uncover rare inputs, and strengthen your logic directly inside your development workflow.
          </p>
         
        </div>
      </section>

      {/* Right Half — For Image / Illustration */}
      <section className="flex-1 bg-gray-100 flex items-center justify-center w-full">
      <video className="h-[100%] w-[100%]" controls autoPlay loop muted>
      <source src="\Screen Recording 2026-03-13 172848.mp4" type="video/mp4" />
    </video>
      </section>

    </main>
  );
}