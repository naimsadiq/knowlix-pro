import { coursesData } from "@/app/lib/data";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, User, Star, CheckCircle } from "lucide-react";

export default function CourseDetails({ params }) {
  const course = coursesData.find((c) => c.skillId.toString() === params.id);
  if (!course) return <div>Not Found</div>;

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/courses" className="inline-flex items-center text-slate-400 hover:text-white mb-6 text-sm"><ArrowLeft size={16} className="mr-2" /> Back</Link>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.skillName}</h1>
          <p className="text-slate-300 text-lg mb-6">{course.description}</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-[-50px] relative z-10 flex flex-col md:flex-row gap-8">
        <div className="md:w-2/3 bg-white rounded-xl shadow-sm border p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Description</h2>
          <p className="text-slate-600 leading-relaxed mb-8">{course.fullDescription || course.description}</p>
          <div className="bg-blue-50 p-6 rounded-lg flex items-center gap-4">
            <Image src={course.providerImage} width={60} height={60} className="rounded-full" alt="instructor"/>
            <div><h4 className="text-lg font-bold text-slate-900">{course.providerName}</h4><p className="text-sm text-slate-600">{course.providerEmail}</p></div>
          </div>
        </div>
        <div className="md:w-1/3">
          <div className="bg-white rounded-xl shadow-lg border overflow-hidden sticky top-24">
            <div className="relative h-48 w-full"><Image src={course.thumbnailImage} fill className="object-cover" alt="thumb"/></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2"><span className="text-3xl font-bold text-slate-900">${course.price}</span></div>
              <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">Enroll Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}