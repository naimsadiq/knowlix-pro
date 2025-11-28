import Link from "next/link";
import Image from "next/image";
import { coursesData, testimonialsData } from "./lib/data";
import { Star, CheckCircle, Users, BookOpen, Trophy } from "lucide-react";

export default function Home() {
  const featuredCourses = coursesData.slice(0, 3);
  const featuredReviews = testimonialsData.slice(0, 3);

  return (
    <div className="bg-white text-gray-900">
      <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 pt-20 pb-28 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2 space-y-6 z-10">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold mb-2">
              🚀 Elevate your skills today
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Creative Skills</span> with Experts
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Join thousands of learners mastering Video Editing, Graphic Design, and 3D Modeling. Learn from industry professionals.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/courses" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-500/30">
                Explore Courses
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 relative">
             <Image 
               src="https://static.vecteezy.com/system/resources/thumbnails/037/098/807/small/ai-generated-a-happy-smiling-professional-man-light-blurry-office-background-closeup-view-photo.jpg" 
               alt="Hero Student" 
               width={600} 
               height={500}
               className="relative rounded-2xl shadow-2xl border-4 border-white z-10 object-cover h-[400px] w-full"
             />
          </div>
        </div>
      </section>

      <section className="bg-blue-700 py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-blue-500/50">
          <div><h3 className="text-4xl font-bold mb-1">10k+</h3><p className="text-blue-200">Active Students</p></div>
          <div><h3 className="text-4xl font-bold mb-1">200+</h3><p className="text-blue-200">Courses</p></div>
          <div><h3 className="text-4xl font-bold mb-1">4.8</h3><p className="text-blue-200">Rating</p></div>
          <div><h3 className="text-4xl font-bold mb-1">50+</h3><p className="text-blue-200">Mentors</p></div>
        </div>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose Knowlix?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We provide the best learning environment with high-quality resources and expert guidance.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-slate-50 rounded-xl hover:shadow-lg transition duration-300 border border-slate-100">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6"><BookOpen size={28}/></div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Expert-Led Courses</h3>
            <p className="text-slate-600">Learn from industry experts who have real-world experience and passion for teaching.</p>
          </div>
          <div className="p-8 bg-slate-50 rounded-xl hover:shadow-lg transition duration-300 border border-slate-100">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-6"><Users size={28}/></div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Community Support</h3>
            <p className="text-slate-600">Join our vibrant community of learners to share ideas, get feedback, and grow together.</p>
          </div>
          <div className="p-8 bg-slate-50 rounded-xl hover:shadow-lg transition duration-300 border border-slate-100">
            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-6"><Trophy size={28}/></div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">Certification</h3>
            <p className="text-slate-600">Earn recognized certificates upon completion to showcase your skills to employers.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
             <div><h2 className="text-3xl font-bold text-slate-900 mb-2">Trending Courses</h2><p className="text-slate-600">Pick from our most popular courses</p></div>
             <Link href="/courses" className="text-blue-600 font-bold hover:underline">View All Courses →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <div key={course.skillId} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col h-full">
                <div className="relative h-48">
                  <Image src={course.thumbnailImage} alt={course.skillName} fill className="object-cover" />
                  <span className="absolute top-4 right-4 bg-white/90 px-2 py-1 rounded text-xs font-bold text-blue-700 shadow-sm">{course.category}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-slate-900 mb-2 line-clamp-2">{course.skillName}</h3>
                  <div className="flex items-center gap-1 mb-4">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-slate-800">{course.rating}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t pt-4">
                    <span className="text-2xl font-bold text-slate-900">${course.price}</span>
                    <Link href={`/courses/${course.skillId}`} className="text-blue-600 font-bold text-sm hover:bg-blue-50 px-3 py-1.5 rounded transition">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">What Our Students Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredReviews.map((review) => (
              <div key={review.id} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative">
                <div className="flex items-center gap-4 mb-6">
                  <Image src={review.studentImage} width={50} height={50} className="rounded-full border-2 border-white shadow-sm" alt="student" />
                  <div><h4 className="font-bold text-slate-900">{review.studentName}</h4><p className="text-xs text-slate-500">{review.studentRole}</p></div>
                </div>
                <p className="text-slate-600 italic leading-relaxed">"{review.reviewText}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
