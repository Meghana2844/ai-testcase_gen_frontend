// components/Navbar.js
import Image from "next/image";
import Link from "next/link";
export default function Navbar() {
  return (
    <div className="bg-white p-8 text-l">
      <nav className="relative flex items-center">
        
    
        <div className="text-slate-500 absolute left-0">
          <Link className="mx-4" href="/">Home</Link>  
          <Link className="mx-4" href="/about">About</Link> 
          <Link className="mx-4" href="/contact">Contact</Link>
        </div>

       
        <div className=" text-black absolute inset-0 flex items-center justify-center">
          <Image src="/quality-assurance.png" alt="Logo" width={30} height={30} />
          <h1 className="text-3xl font-bold hover:text-mauve-400">Outlier</h1>
        </div>
        <div className=" text-slate-500 absolute right-0">
          <Link className="mx-4" href="/docs">Docs</Link>  
          <Link className="mx-4" href="/playground">Playground</Link>
          <button className="bg-mauve-600 hover:bg-mauve-500 text-white font-bold py-2 px-4 rounded-xl">
            Get Started
          </button>
        </div>

      </nav>
    </div>
  );
}