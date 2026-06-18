import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../../context/AppContext.jsx";
import Loading from "../../components/student/Loading.jsx";
import humanizeDuration from "humanize-duration";
import Footer from "../../components/student/Footer.jsx";
import YouTube from "react-youtube";
import axios from "axios";
import { toast } from "react-toastify";

const CourseDetails = () => {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [openSection, setOpenSection] = useState({});
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false);
  const [playerData, setPlayerData] = useState(null);

  const {
    allCourses, calculateRating, calculateChapterTime,
    calculateCourseDuration, calculateNoOfLectures,
    currency, backendUrl, userData, getToken
  } = useContext(AppContext);

  const fetchCourseData = async () => {
    try {
      const {data} = await axios.get(backendUrl + '/api/course/' + id);
      if(data.success){ setCourseData(data.courseData); }
      else { toast.error(data.message); }
    } catch (error) { toast.error(error.message); }
  };

  const enrollCourse = async () => {
    try {
      const token = await getToken();
      if (!token) return toast.warn('Login to enroll the course');
      if (!courseData) return toast.error('Course data not loaded.');
      if(isAlreadyEnrolled) return toast.warn('Already enrolled');
      const {data} = await axios.post(
        backendUrl + '/api/user/purchase', 
        {courseId: courseData._id}, 
        {headers: {Authorization: `Bearer ${token}`}}
      );
      if(data.success){ window.location.replace(data.session_url); }
      else { toast.error(data.message); }
    } catch (error) { toast.error(error.message); }
  }

  useEffect(() => { fetchCourseData(); }, []);
  useEffect(() => {
    if(userData && courseData && Array.isArray(userData.enrolledCourses)){
      setIsAlreadyEnrolled(userData.enrolledCourses.includes(courseData._id));
    }
  }, [userData, courseData]);

  const toggleSection = (index) => {
    setOpenSection((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const extractYouTubeId = (url) => {
    try {
      const urlObj = new URL(url);
      if (urlObj.hostname === "youtu.be") return urlObj.pathname.slice(1);
      if (urlObj.searchParams.get("v")) return urlObj.searchParams.get("v");
      return null;
    } catch { return null; }
  };

  if (!courseData && allCourses.length > 0) return <Loading />;
  if (!courseData && allCourses.length === 0) return <p className="p-8">Course not found</p>;

  const rating = calculateRating(courseData);

  return (
    <>
      {/* Hero Banner */}
      <div className="relative pt-24 pb-14 md:pt-28 md:pb-20 bg-gradient-to-b from-primary-50/60 to-transparent">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex md:flex-row flex-col-reverse gap-8 items-start">
          {/* Info */}
          <div className="max-w-2xl z-10 flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              {courseData.courseTitle}
            </h1>
            <p className="pt-3 text-gray-500 text-sm md:text-base leading-relaxed max-w-xl"
               dangerouslySetInnerHTML={{ __html: courseData.courseDescription.slice(0, 200) }} />

            <div className="flex flex-wrap items-center gap-4 pt-4 text-sm">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-amber-500">{rating}</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-amber-400' : 'text-gray-200'}`} 
                         fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-primary-500 font-medium">
                  ({courseData.courseRatings.length} {courseData.courseRatings.length === 1 ? 'rating' : 'ratings'})
                </span>
              </div>
              <div className="w-px h-4 bg-gray-200" />
              <span className="text-gray-500">
                {courseData.enrolledStudents.length} {courseData.enrolledStudents.length > 1 ? 'students' : 'student'}
              </span>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Created by{" "}
              <span className="text-primary-600 font-medium">
                {courseData.educator && typeof courseData.educator === 'object' ? courseData.educator.name : 'Instructor'}
              </span>
            </p>
          </div>

          {/* Purchase Card */}
          <div className="z-10 w-full md:w-auto flex-shrink-0 md:sticky md:top-28">
            <div className="rounded-2xl overflow-hidden bg-white shadow-xl shadow-gray-200/60
                           border border-gray-100 min-w-[280px] sm:min-w-[360px] max-w-[420px]">
              {playerData ? (
                <YouTube videoId={playerData.videoId} opts={{ playerVars: { autoplay: 1 }}} iframeClassName="w-full aspect-video" />
              ) : (
                <img src={courseData.courseThumbnail} alt="" className="w-full aspect-video object-cover" />
              )}

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-red-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs font-semibold"><span className="font-bold">5 days</span> left at this price!</p>
                </div>

                <div className="flex items-baseline gap-3">
                  <p className="text-3xl md:text-4xl font-bold text-gray-900">
                    {currency}{(courseData.coursePrice - (courseData.discount * courseData.coursePrice) / 100).toFixed(2)}
                  </p>
                  {courseData.discount > 0 && (
                    <>
                      <p className="text-lg text-gray-400 line-through">{currency}{courseData.coursePrice}</p>
                      <span className="px-2 py-0.5 rounded-lg bg-green-50 text-green-600 text-xs font-bold">
                        {courseData.discount}% OFF
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-500 py-1">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                    <span>{rating} rating</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{calculateCourseDuration(courseData)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                    </svg>
                    <span>{calculateNoOfLectures(courseData)} lessons</span>
                  </div>
                </div>

                <button onClick={enrollCourse} 
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    isAlreadyEnrolled 
                      ? 'bg-green-50 text-green-600 border border-green-200 cursor-default' 
                      : 'btn-primary hover:shadow-lg'
                  }`}>
                  <span>{isAlreadyEnrolled ? "✓ Already Enrolled" : "Enroll Now"}</span>
                </button>

                <div className="pt-3 border-t border-gray-100">
                  <p className="text-sm font-semibold text-gray-800 mb-3">What's included:</p>
                  <ul className="space-y-2">
                    {['Lifetime access with free updates', 'Step-by-step project guidance', 'Downloadable resources & source code', 'Quizzes to test your knowledge', 'Certificate of completion'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-gray-500">
                        <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-gray-900 mb-5">Course Structure</h2>
          <div className="space-y-3">
            {courseData.courseContent.map((chapter, index) => (
              <div key={index} className="border border-gray-100 bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 cursor-pointer select-none hover:bg-gray-50 transition-colors"
                     onClick={() => toggleSection(index)}>
                  <div className="flex items-center gap-3">
                    <svg className={`w-4 h-4 text-gray-400 transform transition-transform duration-300 ${openSection[index] ? "rotate-180" : ""}`} 
                         fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                    <p className="font-semibold text-sm text-gray-800">{chapter.chapterTitle}</p>
                  </div>
                  <p className="text-xs text-gray-400 font-medium hidden sm:block">
                    {chapter.chapterContent.length} lectures · {calculateChapterTime(chapter)}
                  </p>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${openSection[index] ? "max-h-96" : "max-h-0"}`}>
                  <ul className="px-4 sm:px-5 py-2 border-t border-gray-50 space-y-0.5">
                    {chapter.chapterContent.map((lecture, i) => (
                      <li key={i} className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-primary-50/50 transition-colors">
                        <svg className="w-4 h-4 text-primary-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                        </svg>
                        <div className="flex items-center justify-between w-full text-sm">
                          <p className="text-gray-700 text-xs sm:text-sm">{lecture.lectureTitle}</p>
                          <div className="flex items-center gap-3">
                            {lecture.isPreviewFree && (
                              <button onClick={() => setPlayerData({ videoId: extractYouTubeId(lecture.lectureUrl) })}
                                className="text-xs text-primary-500 font-semibold hover:text-primary-700 px-2 py-0.5 rounded-md hover:bg-primary-50 transition-colors">
                                Preview
                              </button>
                            )}
                            <span className="text-xs text-gray-400 hidden sm:inline">
                              {humanizeDuration(lecture.lectureDuration * 60 * 1000, { units: ["h", "m"] })}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="py-14">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Course Description</h3>
            <div className="rich-text" dangerouslySetInnerHTML={{ __html: courseData.courseDescription }} />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CourseDetails;
