import { coursesData } from "@/app/lib/data";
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
                <td className="p-4">${course.price}</td>
                <td className="p-4 text-right space-x-2"><button className="text-blue-600"><Eye size={18}/></button><button className="text-red-600"><Trash2 size={18}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}