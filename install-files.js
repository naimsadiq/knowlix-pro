const fs = require("fs");
const path = require("path");

// Helper to ensure directory exists
const ensureDirectoryExistence = (filePath) => {
  const dirname = path.dirname(filePath);
  if (fs.existsSync(dirname)) {
    return true;
  }
  ensureDirectoryExistence(dirname);
  fs.mkdirSync(dirname);
};

// Helper to write file
const writeFile = (filePath, content) => {
  const absolutePath = path.join(process.cwd(), filePath);
  ensureDirectoryExistence(absolutePath);
  fs.writeFileSync(absolutePath, content, "utf8");
  console.log(`✅ Created: ${filePath}`);
};

// --- DATA ---
const dataJsContent = `
export const coursesData = [
  {
    "skillId": 301,
    "skillName": "Adobe Photoshop CC: Beginner Photo Retouching",
    "providerName": "Niharika Sen",
    "providerEmail": "niharika.sen@photoeditpro.com",
    "price": 350,
    "rating": 4.8,
    "slotsAvailable": 5,
    "description": "Master the fundamental techniques for professional portrait photo retouching using Adobe Photoshop CC.",
    "fullDescription": "Master the fundamental techniques for professional portrait photo retouching using Adobe Photoshop CC. This course covers essential skills like skin smoothing, blemish removal, and enhancing facial features for high-quality results.",
    "thumbnailImage": "https://i.postimg.cc/YCvpF1k9/adobe-cc-photoshop.jpg",
    "providerImage": "https://i.postimg.cc/J46rtTw1/Niharika-Sen.jpg",
    "category": "Photo Editing"
  },
  {
    "skillId": 302,
    "skillName": "Adobe Premiere Pro: Video Editing for Social Media",
    "providerName": "Raiyan Chowdhary",
    "providerEmail": "raiyan.chowdhary@videoace.net",
    "price": 400,
    "rating": 4.6,
    "slotsAvailable": 4,
    "description": "Learn rapid cutting, dynamic transitions, and creating engaging motion graphics tailored for social media platforms.",
    "fullDescription": "Learn rapid cutting, dynamic transitions, and creating engaging motion graphics tailored for social media platforms. This comprehensive course teaches you how to optimize and export videos specifically for high-performance viewing on Instagram Reels, TikTok, and YouTube Shorts.",
    "thumbnailImage": "https://i.postimg.cc/nhXHmvZV/premiere-pro.png",
    "providerImage": "https://i.postimg.cc/W1qQBMvH/image.jpg",
    "category": "Video Editing"
  },
  {
    "skillId": 303,
    "skillName": "Colour Grading Masterclass with DaVinci Resolve",
    "providerName": "Fahim Ahmed",
    "providerEmail": "fahim.ahmed.colorist@postprod.io",
    "price": 500,
    "rating": 4.9,
    "slotsAvailable": 3,
    "description": "An in-depth training program focused entirely on professional colour grading within DaVinci Resolve.",
    "fullDescription": "An in-depth training program focused entirely on professional colour grading within DaVinci Resolve, the industry standard. You will learn to use advanced tools like colour wheels, curves, and scopes.",
    "thumbnailImage": "https://i.postimg.cc/bwZznQ8r/Da-Vinci-Resolve.jpg",
    "providerImage": "https://i.postimg.cc/ZK7b0fkS/fahim-ahmed.jpg",
    "category": "Video Editing"
  },
  {
    "skillId": 304,
    "skillName": "GIMP and Free Software Photo Manipulation",
    "providerName": "Tanjila Islam",
    "providerEmail": "tanjila.islam@opensourcegfx.org",
    "price": 300,
    "rating": 4.5,
    "slotsAvailable": 6,
    "description": "Discover how to edit photos and create complex visual composites using GIMP, the free alternative to Photoshop.",
    "fullDescription": "Discover how to edit photos and create complex visual composites using GIMP, the leading free and open-source alternative to Photoshop.",
    "thumbnailImage": "https://i.postimg.cc/vZ4QnWMs/gimp-interface.jpg",
    "providerImage": "https://media.istockphoto.com/id/964079476/photo/asian-woman-in-modern-office.jpg?s=612x612&w=0&k=20&c=3kWitEUoQyHNBZhQLjvk69PuoHbw_6t9Fq8D2FO_dD8=",
    "category": "Photo Editing"
  },
  {
    "skillId": 305,
    "skillName": "Adobe After Effects: Motion Graphics Basics",
    "providerName": "Elias Hasan",
    "providerEmail": "elias.hasan@motionlab.tech",
    "price": 450,
    "rating": 4.7,
    "slotsAvailable": 5,
    "description": "Get a comprehensive introduction to creating visually stunning motion graphics using Adobe After Effects.",
    "fullDescription": "Get a comprehensive introduction to creating visually stunning motion graphics using Adobe After Effects. You will learn to animate text, design dynamic intros, and build professional lower-thirds.",
    "thumbnailImage": "https://i.postimg.cc/MpnWByxp/adobe-after-effects.jpg",
    "providerImage": "https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg?s=612x612&w=0&k=20&c=buXwOYjA_tjt2O3-kcSKqkTp2lxKWJJ_Ttx2PhYe3VM=",
    "category": "Video Editing"
  },
  {
    "skillId": 306,
    "skillName": "Lightroom Classic: Efficient Workflow",
    "providerName": "Sadia Akhter",
    "providerEmail": "sadia.akhter@lightroomexpert.com",
    "price": 380,
    "rating": 4.9,
    "slotsAvailable": 3,
    "description": "Streamline your post-processing using Lightroom Classic to develop an incredibly fast and efficient workflow.",
    "fullDescription": "Streamline your post-processing using Lightroom Classic to develop an incredibly fast and efficient photo editing workflow. This course covers everything from organizing massive photo libraries to creating and utilizing personalized presets.",
    "thumbnailImage": "https://i.postimg.cc/QdFX7psV/lightroom.jpg",
    "providerImage": "https://i.postimg.cc/9F8mzx3c/sadia-akther.jpg",
    "category": "Photo Editing"
  },
  {
    "skillId": 308,
    "skillName": "Figma for UI/UX Prototyping",
    "providerName": "Rumana Haque",
    "providerEmail": "rumana.haque@uxdesignpath.net",
    "price": 370,
    "rating": 4.8,
    "slotsAvailable": 4,
    "description": "Learn to use Figma beyond basic wireframing by focusing on the preparation and editing of visual assets.",
    "fullDescription": "Learn to use Figma beyond basic wireframing by focusing on the preparation and editing of visual assets for modern application interfaces. This course teaches how to crop, optimize, and export images, icons, and graphic elements.",
    "thumbnailImage": "https://i.postimg.cc/g2xYhvdP/Figma.jpg",
    "providerImage": "https://i.postimg.cc/4NLfn8Cf/rumana-haque.jpg",
    "category": "Design"
  }
];

export const testimonialsData = [
  {
    "id": 101,
    "reviewText": "Niharika Ma'am's classes were truly excellent. As a photography student, I learned the basics of portrait retouching very easily.",
    "studentName": "Adnan Karim",
    "studentRole": "Student",
    "studentImage": "https://i.postimg.cc/fT2zkH4W/Adnan-Karim.jpg",
    "rating": 5.0
  },
  {
    "id": 102,
    "reviewText": "I wanted to make fast-paced videos for social media. Learning rapid cutting and dynamic transitions in this course has significantly increased my workflow speed.",
    "studentName": "Lubna Akter",
    "studentRole": "Student",
    "studentImage": "https://i.postimg.cc/bNCyd6Xc/lubna-akter.jpg",
    "rating": 4.5
  },
  {
    "id": 103,
    "reviewText": "Fahim Sir's expertise is unmatched! The lessons on professional colour grading within DaVinci Resolve transformed my ability to create cinematic looks.",
    "studentName": "Rahim Hossain",
    "studentRole": "Student",
    "studentImage": "https://i.postimg.cc/15Cm4Wx5/rahim-hossain.jpg",
    "rating": 5.0
  }
];
`;

// --- NEXT CONFIG ---
const nextConfigContent = `/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.postimg.cc" },
      { protocol: "https", hostname: "media.istockphoto.com" },
      { protocol: "https", hostname: "static.vecteezy.com" },
    ],
  },
};

module.exports = nextConfig;`;

// --- AUTH PROVIDER ---
const authProviderContent = `"use client";
import { SessionProvider } from "next-auth/react";

export default function AuthProvider({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}`;

// --- NAVBAR ---
const navbarContent = `"use client";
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
}`;

// --- FOOTER ---
const footerContent = `export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4 text-blue-400">Knowlix</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Empowering your creative journey with expert-led courses and community support.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>Home</li>
            <li>All Courses</li>
            <li>Success Stories</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-lg">Support</h4>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>FAQ</li>
            <li>Contact Us</li>
            <li>Terms of Service</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-lg">Connect</h4>
          <p className="text-gray-400 text-sm mb-2">Dhaka, Bangladesh</p>
          <p className="text-gray-400 text-sm">support@knowlix.com</p>
        </div>
      </div>
      <div className="text-center text-gray-500 text-sm mt-12 border-t border-gray-800 pt-8">
        &copy; 2024 Knowlix. All rights reserved.
      </div>
    </footer>
  );
}`;

// --- HOME PAGE ---
const homePageContent = `import Link from "next/link";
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
                    <span className="text-2xl font-bold text-slate-900">\${course.price}</span>
                    <Link href={\`/courses/\${course.skillId}\`} className="text-blue-600 font-bold text-sm hover:bg-blue-50 px-3 py-1.5 rounded transition">View Details</Link>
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
`;

// --- LAYOUT ---
const layoutContent = `import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Knowlix - Learn Creative Skills",
  description: "Best online course platform for editing and design",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
`;

// --- LOGIN ---
const loginContent = `"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.ok) { router.push("/"); router.refresh(); } else { alert("Login Failed! Use admin@knowlix.com / 123456"); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-2 text-slate-900">Welcome Back</h2>
        <p className="text-center text-slate-500 mb-8">Login to manage your courses</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="admin@knowlix.com" required />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="123456" required />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition shadow-md">Sign In</button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">Or continue with</p>
          <button onClick={() => signIn("google", { callbackUrl: "/" })} className="mt-3 w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-50 flex justify-center items-center font-medium text-slate-700">Google</button>
        </div>
      </div>
    </div>
  );
}`;

// --- COURSES ---
const coursesPageContent = `"use client";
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
                   <div><p className="text-xl font-bold text-slate-900">\${course.price}</p></div>
                   <Link href={\`/courses/\${course.skillId}\`} className="bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded hover:bg-slate-800 transition">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`;

// --- COURSE DETAILS ---
const courseDetailContent = `import { coursesData } from "@/app/lib/data";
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
              <div className="flex items-center justify-between mb-2"><span className="text-3xl font-bold text-slate-900">\${course.price}</span></div>
              <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">Enroll Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}`;

// --- AUTH ROUTE ---
const authRouteContent = `import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    GoogleProvider({ clientId: process.env.GOOGLE_CLIENT_ID || "", clientSecret: process.env.GOOGLE_CLIENT_SECRET || "" }),
    CredentialsProvider({
      name: "Credentials",
      credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
      async authorize(credentials) {
        if (credentials.email === "admin@knowlix.com" && credentials.password === "123456") {
          return { id: "1", name: "Admin User", email: "admin@knowlix.com", role: "admin" };
        }
        return null;
      },
    }),
  ],
  pages: { signIn: "/login" },
  callbacks: { async session({ session, token }) { if(token) session.user.id = token.sub; return session; } }
});
export { handler as GET, handler as POST };`;

// --- ADD COURSE ---
const addCourseContent = `"use client";
import { useState } from "react";
import { Upload } from "lucide-react";

export default function AddCourse() {
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); alert("Product added successfully!"); }, 1000);
  };
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-sm border p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Add New Product</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="text" required className="w-full border border-gray-300 p-2.5 rounded-lg" placeholder="Product Title" />
          <input type="number" required className="w-full border border-gray-300 p-2.5 rounded-lg" placeholder="Price" />
          <textarea rows="4" required className="w-full border border-gray-300 p-2.5 rounded-lg" placeholder="Description"></textarea>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700">{loading ? "Saving..." : "Add Product"}</button>
        </form>
      </div>
    </div>
  );
}`;

// --- MANAGE COURSES ---
const manageCoursesContent = `import { coursesData } from "@/app/lib/data";
import Image from "next/image";
import { Edit, Trash2, Eye } from "lucide-react";

export default function ManageCourses() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Manage Products</h1>
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead><tr className="bg-gray-50 border-b"><th className="p-4">Product</th><th className="p-4">Price</th><th className="p-4 text-right">Actions</th></tr></thead>
          <tbody>
            {coursesData.map((course) => (
              <tr key={course.skillId} className="border-b hover:bg-blue-50/50">
                <td className="p-4 font-medium">{course.skillName}</td>
                <td className="p-4">\${course.price}</td>
                <td className="p-4 text-right space-x-2"><button className="text-blue-600"><Eye size={18}/></button><button className="text-red-600"><Trash2 size={18}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`;

// --- MIDDLEWARE ---
const middlewareContent = `export { default } from "next-auth/middleware";
export const config = { matcher: ["/dashboard/:path*"] };`;

// --- ENV ---
const envContent = `NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=sosecret123`;

// --- FILE MAPPING ---
const files = {
  "app/lib/data.js": dataJsContent,
  "components/Navbar.js": navbarContent,
  "components/Footer.js": footerContent,
  "components/AuthProvider.js": authProviderContent,
  "app/page.js": homePageContent,
  "app/layout.js": layoutContent,
  "app/login/page.js": loginContent,
  "app/courses/page.js": coursesPageContent,
  "app/courses/[id]/page.js": courseDetailContent,
  "app/api/auth/[...nextauth]/route.js": authRouteContent,
  "app/dashboard/add-course/page.js": addCourseContent,
  "app/dashboard/manage-courses/page.js": manageCoursesContent,
  "middleware.js": middlewareContent,
  "next.config.js": nextConfigContent,
  ".env": envContent,
};

// --- EXECUTION ---
Object.keys(files).forEach((filePath) => {
  writeFile(filePath, files[filePath]);
});

console.log('🎉 Project setup complete! Run "npm run dev" to start.');
