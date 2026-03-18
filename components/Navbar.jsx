"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getMyProfile } from "../src/app/api/authServices";
export default function Navbar({bgcolor = "bg-white"}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("access_token");
      
      if (token) {
        try {
          const userData = await getMyProfile();
          setUser(userData);
        } catch (err) {
          console.error("Session invalid");
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
        }
      }
      setLoading(false); 
    };

    initAuth();
  }, []);

  return (
    <div className="z-1 text-l relative ">
      <nav className={`${bgcolor} h-22 fixed p-6 w-full flex gap-4`}>
        <div className={`flex items-center justify-between ${(user == null) ? "w-[90%]" : "w-[95%]" }`}>

        
        <div className={(bgcolor=="bg-white") ? "text-slate-500" : "text-white" }>
          <Link className="mx-4" href="/">Home</Link>  
          <Link className="mx-4" href="/about">About</Link> 
          <Link className="mx-4" href="/contact">Contact</Link>
        </div>

       
      <Link  href ="/" className=" text-black  flex items-center justify-center">
          <Image src="/quality-assurance.png" alt="Logo" width={30} height={30} />
          <h1 className={` ${(bgcolor=="bg-white") ? " text-mauve-700  hover:text-mauve-400" : " text-mauve-400  hover:text-mauve-200" }  text-3xl font-bold`}>Outlier</h1>
          
        </Link>
        <div className={(bgcolor=="bg-white") ? "text-slate-500" : "text-white flex justify-between" }>
          <Link className="mx-4 items-center align-center" href="/docs">Docs</Link>  
          <Link className="mx-4" href="/playground">Playground</Link>
        </div>
        </div>
        { (user != null) ? (
          <div className="relative-group flex items-center">
            <button  
            className="w-10 h-10 rounded-full bg-[#9d8189] text-white flex items-center max-sm:hidden justify-center font-bold">
                {user.username[0].toUpperCase()}
                    </button>
                    <div className="absolute top-full right-0 h-3 w-full"></div>
             <div className="absolute right-0 mt-2 w-32 bg-white shadow-lg rounded-lg opacity-0 group-hover:opacity-100 transition duration-200 z-50">
      <button
        onClick={() => {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          window.location.reload(); 
        }}
        className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100 rounded-lg"
      >
        Logout
      </button>
    </div>
    </div>
          ) : (
          <Link href ="/login"
          className="bg-mauve-600 hover:bg-mauve-500 text-white font-bold py-2 px-4 rounded-xl">
            Get Started
          </Link>
        )
          }

      </nav>
    </div>
  );
}