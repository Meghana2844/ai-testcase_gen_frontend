"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getMyProfile } from "../src/app/api/authServices";
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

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
          <Link className="mx-4 hover:text-mauve-700 hover:font-bold transition" href="/">Home</Link>  
          <Link className="mx-4 hover:text-mauve-700 hover:font-bold" href="/about">About</Link> 
          <Link className="mx-4 hover:text-mauve-700 hover:font-bold" href="/contact">Contact</Link>
        </div>

       
      <Link  href ="/" className=" text-black  flex items-center justify-center">
          <Image src="/quality-assurance.png" alt="Logo" width={30} height={30} />
          <h1 className={` ${(bgcolor=="bg-white") ? " text-mauve-700  hover:text-mauve-400" : " text-mauve-400  hover:text-mauve-200" }  text-3xl font-bold`}>Outlier</h1>
          
        </Link>
        <div className={(bgcolor=="bg-white") ? "text-slate-500" : "text-white flex justify-between" }>
          <Link className="mx-4 items-center align-center hover:text-mauve-700 hover:font-bold" href="/docs">Docs</Link>  
          <Link className="mx-4 hover:text-mauve-700 hover:font-bold" href="/playground">Playground</Link>
        </div>
        </div>
        { (user != null) ? (
          <div className="relative-group flex items-center">
            <Menu as="div" className="relative inline">
            <MenuButton  
            className="w-10 h-10 rounded-full bg-[#9d8189] text-white flex items-center max-sm:hidden justify-center font-bold cursor-pointer">
                {user.username[0].toUpperCase()}
                
                    </MenuButton>
                    <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-24 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
      >
        <div className="py-1">
          <MenuItem>
              <button
              onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
                className="block px-4 py-2 text-left text-sm text-gray-300 data-focus:bg-white/5 data-focus:text-white data-focus:outline-hidden"
              >
                Logout
              </button>
              </MenuItem>
              </div>
      </MenuItems>
    </Menu>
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