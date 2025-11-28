"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, X, User, ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-3xl font-extrabold text-blue-700 tracking-tight">Knowlix</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 font-medium hover:text-blue-600 transition">Home</Link>
            <Link href="/courses" className="text-gray-700 font-medium hover:text-blue-600 transition">Courses</Link>
            <Link href="/#testimonials" className="text-gray-700 font-medium hover:text-blue-600 transition">Reviews</Link>
            
            {session ? (
              <div className="relative">
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 text-gray-800 hover:text-blue-600 focus:outline-none border px-3 py-1.5 rounded-full hover:bg-gray-50 transition"
                >
                   {session.user.image ? (
                     <Image src={session.user.image} width={30} height={30} className="rounded-full" alt="User" />
                   ) : (
                     <User size={20} />
                   )}
                  <span className="font-semibold text-sm">{session.user.name}</span>
                  <ChevronDown size={16} />
                </button>
                
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="text-sm font-bold text-gray-800 truncate">{session.user.email}</p>
                    </div>
                    <Link href="/dashboard/add-course" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700">Add Product</Link>
                    <Link href="/dashboard/manage-courses" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700">Manage Products</Link>
                    <div className="border-t border-gray-100 mt-1">
                      <button onClick={() => signOut()} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Logout</button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">Login</Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            <Link href="/" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Home</Link>
            <Link href="/courses" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">Courses</Link>
            {session ? (
              <>
                <Link href="/dashboard/add-course" className="block px-3 py-3 text-base font-medium text-blue-600 hover:bg-blue-50 rounded-md">Add Product</Link>
                <Link href="/dashboard/manage-courses" className="block px-3 py-3 text-base font-medium text-blue-600 hover:bg-blue-50 rounded-md">Manage Products</Link>
                <button onClick={() => signOut()} className="block w-full text-left px-3 py-3 text-base font-medium text-red-600 hover:bg-red-50 rounded-md">Logout</button>
              </>
            ) : (
              <Link href="/login" className="block w-full text-center mt-4 bg-blue-600 text-white px-3 py-3 rounded-lg font-bold">Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}