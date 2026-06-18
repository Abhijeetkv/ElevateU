import React, { useContext, useEffect, useState } from "react";
import Loading from "../../components/student/Loading";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const StudentEnrolled = () => {
  const {backendUrl, getToken, isEducator} = useContext(AppContext);
  const [enrolledStudents, setEnrolledStudents] = useState(null);

  const fetchEnrolledStudents = async () => {
    try {
      const token = await getToken()
      const {data} = await axios.get(backendUrl + '/api/educator/enrolled-students', {headers: {Authorization: `Bearer ${token}`}})
      if(data.success){ setEnrolledStudents(data.enrolledStudents.reverse()); }
      else { toast.error(data.message); }
    } catch (error) { toast.error(error.message); }
  };

  useEffect(() => { if(isEducator) fetchEnrolledStudents(); }, [isEducator]);

  return enrolledStudents ? (
    <div className="min-h-screen p-5 sm:p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Students Enrolled</h1>
        <p className="text-sm text-gray-400 mt-1">
          {enrolledStudents.length} {enrolledStudents.length === 1 ? 'student' : 'students'} enrolled
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm max-w-4xl">
        <table className="w-full">
          <thead className="bg-gray-50/80">
            <tr className="text-xs text-gray-500 uppercase tracking-wider">
              <th className="px-5 py-3.5 font-semibold text-center hidden sm:table-cell w-12">#</th>
              <th className="px-5 py-3.5 font-semibold text-left">Student</th>
              <th className="px-5 py-3.5 font-semibold text-left">Course</th>
              <th className="px-5 py-3.5 font-semibold text-left hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {enrolledStudents.map((item, index) => (
              <tr key={index} className="border-t border-gray-50 hover:bg-primary-50/30 transition-colors">
                <td className="px-5 py-3.5 text-center hidden sm:table-cell text-gray-400 text-xs">{index + 1}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <img src={item.student.imageUrl} alt="" className="w-8 h-8 rounded-full ring-2 ring-gray-100 object-cover" />
                    <span className="font-medium text-gray-700 truncate">{item.student.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-gray-500 truncate">{item.courseTitle}</td>
                <td className="px-5 py-3.5 text-gray-400 text-xs hidden sm:table-cell">
                  {new Date(item.purchaseDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ) : <Loading />
};

export default StudentEnrolled;
