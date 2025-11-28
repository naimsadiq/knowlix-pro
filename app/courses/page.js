"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { coursesData } from "../lib/data";
import { Search, Star } from "lucide-react";

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredCourses = coursesData.filter(course => 
    course.skillName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    course.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Explore Our Courses</h1>
          <div className="relative max-w-lg mx-auto">
            <input type="text" placeholder="Search by name or category..." className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 shadow-sm" onChange={(e) => setSearchTerm(e.target.value)} />
            <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div key={course.skillId} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition border border-gray-100 flex flex-col">
              <div className="relative h-52 w-full"><Image src={course.thumbnailImage} alt={course.skillName} fill className="object-cover" /></div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between mb-2"><span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{course.category}</span><div className="flex text-yellow-500"><Star size={14} fill="currentColor" /><span className="text-sm font-bold ml-1 text-slate-700">{course.rating}</span></div></div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 line-clamp-2">{course.skillName}</h3>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                   <div><p className="text-xl font-bold text-slate-900">${course.price}</p></div>
                   <Link href={`/courses/${course.skillId}`} className="bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded hover:bg-slate-800 transition">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}