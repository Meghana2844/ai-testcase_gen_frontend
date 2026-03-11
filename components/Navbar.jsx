// components/Navbar.js
import Image from "next/image";
import Link from "next/link";
export default function Navbar() {
  return (
    <div className="z-1 bg-white text-l relative ">
      <nav className="bg-white h-22 fixed flex items-center justify-between p-8 w-full">
        
    
        <div className="text-slate-500">
          <Link className="mx-4" href="/">Home</Link>  
          <Link className="mx-4" href="/about">About</Link> 
          <Link className="mx-4" href="/contact">Contact</Link>
        </div>

       
        <div className=" text-black  flex items-center justify-center">
          <Image src="/quality-assurance.png" alt="Logo" width={30} height={30} />
          <h1 className="text-mauve-700 text-3xl font-bold hover:text-mauve-400">Outlier</h1>
        </div>
        <div className=" text-slate-500 ">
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