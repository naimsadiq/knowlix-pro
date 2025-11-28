"use client";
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
}