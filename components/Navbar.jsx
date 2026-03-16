// components/Navbar.js
import Image from "next/image";
import Link from "next/link";
export default function Navbar({bgcolor = "bg-white"}) {
  return (
    <div className="z-1 text-l relative ">
      <nav className={`${bgcolor} h-22 fixed flex items-center justify-between p-8 w-full`}>
        
    
        <div className={(bgcolor=="bg-white") ? "text-slate-500" : "text-white" }>
          <Link className="mx-4" href="/">Home</Link>  
          <Link className="mx-4" href="/about">About</Link> 
          <Link className="mx-4" href="/contact">Contact</Link>
        </div>

       
      <Link  href ="/" className=" text-black  flex items-center justify-center">
          <Image src="/quality-assurance.png" alt="Logo" width={30} height={30} />
          <h1 className={` ${(bgcolor=="bg-white") ? " text-mauve-700  hover:text-mauve-400" : " text-mauve-400  hover:text-mauve-200" }  text-3xl font-bold`}>Outlier</h1>
          
        </Link>
        <div className={(bgcolor=="bg-white") ? "text-slate-500" : "text-white" }>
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