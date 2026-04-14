import Link from "next/link";
import Navbar from "../../components/Navbar";
export default function Home() {

  return (
    <>
    <Navbar />
    <main className="h-screen flex p-12">
      
      <section className="flex-1 bg-white flex items-center p-9">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold text-mauve-500">
            EdgeLab &lt;/&gt;
          </h1>
          <h2 className="text-4xl font-semibold mb-4 text-gray-800">
            Discover edge cases before they break your code.
          </h2>
          <p className="text-lg text-gray-600">
            A VS Code extension that inspects your code and generates edge test cases instantly. 
Test boundaries, uncover rare inputs, and strengthen your logic directly inside your development workflow.
          </p>
          <div className="flex gap-4 mt-4">
     <Link  href="https://marketplace.visualstudio.com/items?itemName=MeghanaAndhavarapu.edgelab" >
    <button className="bg-mauve-600 text-white px-6 py-3 rounded-lg hover:cursor-pointer">
      Install Extension
    </button>
    </Link>

    <Link href='/playground'>
    <button className="border border-mauve-600 text-mauve-600 px-6 py-3 rounded-lg hover:cursor-pointer">
      Try Playground
    </button>
    </Link>
  </div>
         
        </div>
      </section>

     
      <section className="flex-1 bg-gray-100 flex items-center justify-center w-full">
      <video className="h-full w-full" autoPlay loop muted>
      <source src="\Screen Recording 2026-03-13 172848.mp4" type="video/mp4" />
    </video>
      </section>

    </main>
    </>
  );
}