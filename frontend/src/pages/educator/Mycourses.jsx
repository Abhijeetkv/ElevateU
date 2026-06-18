import React, { useEffect } from "react";
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import Loading from "../../components/student/Loading";
import { toast } from "react-toastify";
import axios from "axios";

const Mycourses = () => {
  const { currency, backendUrl, isEducator, getToken } = useContext(AppContext);
  const [courses, setCourses] = useState(null);

  const fetchEducatorCourses = async () => {
    try {
      const token = await getToken()
      const {data} = await axios.get(backendUrl + '/api/educator/courses', {headers: {Authorization: `Bearer ${token}`}})
      data.success && setCourses(data.courses);
    } catch (error) { toast.error(error.message) }
  };

  useEffect(() => { if(isEducator) fetchEducatorCourses(); }, [isEducator]);

  return courses ? (
    <div className="min-h-screen p-5 sm:p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="text-sm text-gray-400 mt-1">
          {courses.length} {courses.length === 1 ? 'course' : 'courses'} created
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm max-w-5xl">
        <table className="w-full">
          <thead className="bg-gray-50/80">
            <tr className="text-xs text-gray-500 uppercase tracking-wider">
              <th className="px-5 py-3.5 font-semibold text-left">Course</th>
              <th className="px-5 py-3.5 font-semibold text-left hidden md:table-cell">Earnings</th>
              <th className="px-5 py-3.5 font-semibold text-center">Students</th>
              <th className="px-5 py-3.5 font-semibold text-left hidden md:table-cell">Published</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {courses.map((course) => (
              <tr key={course._id} className="border-t border-gray-50 hover:bg-primary-50/30 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={course.courseThumbnail} alt="" className="w-14 h-10 object-cover rounded-lg ring-1 ring-gray-100" />
                    <span className="font-medium text-gray-700 truncate max-w-[200px] hidden md:block">{course.courseTitle}</span>
                  </div>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span className="font-semibold text-gray-800">
                    {currency}{' '}{Math.floor(course.enrolledStudents.length * (course.coursePrice - (course.discount * course.coursePrice) / 100))}
                  </span>
                </td>
                <td className="px-5 py-4 text-center">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-50 text-primary-600 text-xs font-bold">
                    {course.enrolledStudents.length}
                  </span>
                </td>
                <td className="px-5 py-4 text-gray-400 text-xs hidden md:table-cell">
                  {new Date(course.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ) : <Loading />
};

export default Mycourses;
