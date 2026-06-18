import React, { useEffect, useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { Line } from 'rc-progress';
import Footer from "../../components/student/Footer";
import { toast } from "react-toastify";
import axios from "axios";

const MyEnrollment = () => {
  const { enrolledCourses, calculateCourseDuration, navigate, userData,
          fetchUserEnrolledCourses, backendUrl, getToken, calculateNoOfLectures } = useContext(AppContext)

  const [progressArray, setProgressArray] = useState([]);

  const getCourseProgress = async () => {
    try {
      const token = await getToken();
      const tempProgressArray = await Promise.all(enrolledCourses.map(async (course) => {
        const { data } = await axios.get(backendUrl + `/api/user/get-course-progress`, {
          params: { courseId: course._id },
          headers: { Authorization: `Bearer ${token}` }
        })
        let totalLectures = calculateNoOfLectures(course);
        const lectureCompleted = data.progressData ? data.progressData.lectureCompleted.length : 0;
        return { totalLectures, lectureCompleted };
      }))
      setProgressArray(tempProgressArray);
    } catch (error) { toast.error(error.message); }
  }

  useEffect(() => { if (userData) fetchUserEnrolledCourses(); }, [userData])
  useEffect(() => { if (enrolledCourses.length > 0) getCourseProgress(); }, [enrolledCourses])

  return (
    <>
      <div className="pt-24 sm:pt-28 md:pt-32 pb-16 px-5 sm:px-8 max-w-7xl mx-auto min-h-screen">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          My Enrollments
        </h1>
        <p className="text-gray-400 mt-1.5 text-sm">
          Track your learning progress across all enrolled courses.
        </p>

        {enrolledCourses.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-5">
              <svg className="w-9 h-9 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
              </svg>
            </div>
            <p className="text-gray-500 font-medium text-lg">No enrollments yet</p>
            <p className="text-gray-400 text-sm mt-1 mb-5">Start learning by exploring our courses</p>
            <button onClick={() => navigate('/course-list')} className="btn-primary px-7 py-2.5 text-sm">
              <span>Browse Courses</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
            {enrolledCourses.map((course, index) => {
              const progress = progressArray[index];
              const progressPercent = progress ? (progress.lectureCompleted / progress.totalLectures) * 100 : 0;
              const isComplete = progressPercent === 100;

              return (
                <div key={index}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5 
                            p-3 sm:p-4 rounded-xl bg-white 
                            border border-gray-100 shadow-sm 
                            hover:shadow-md transition-all duration-300 cursor-pointer group"
                  onClick={() => navigate('/player/' + course._id)}
                >
                  <img src={course.courseThumbnail} alt={course.courseTitle}
                    className="w-full sm:w-32 h-20 object-cover rounded-lg group-hover:ring-2 
                              ring-primary-200 transition-all duration-300" />
                  <div className="flex-1 min-w-0 w-full">
                    <h3 className="font-semibold text-gray-800 text-sm truncate 
                                  group-hover:text-primary-600 transition-colors">
                      {course.courseTitle}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">{calculateCourseDuration(course)}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex-1">
                        <Line strokeWidth={2} percent={progressPercent}
                          strokeColor={isComplete ? '#10B981' : '#6366F1'}
                          trailColor="#E5E7EB"
                          className="rounded-full" />
                      </div>
                      <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
                        {progress && `${progress.lectureCompleted}/${progress.totalLectures}`}
                      </span>
                    </div>
                  </div>
                  <button
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-300 flex-shrink-0 ${
                      isComplete
                        ? 'bg-green-50 text-green-600 border border-green-200'
                        : 'btn-primary'
                    }`}
                    onClick={(e) => { e.stopPropagation(); navigate('/player/' + course._id); }}
                  >
                    <span>{isComplete ? "✓ Completed" : "Watch"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default MyEnrollment;
