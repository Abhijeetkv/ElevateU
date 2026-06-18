import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { useParams } from "react-router-dom";
import humanizeDuration from "humanize-duration";
import YouTube from "react-youtube";
import Footer from "../../components/student/Footer.jsx";
import Rating from "../../components/student/Rating.jsx";
import { toast } from "react-toastify";
import axios from "axios";
import Loading from "../../components/student/Loading.jsx"

const Player = () => {
  const { enrolledCourses, calculateChapterTime, backendUrl, getToken, userData, fetchUserEnrolledCourses } = useContext(AppContext);
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [openSection, setOpenSection] = useState({});
  const [playerData, setPlayerData] = useState(null);
  const [progressData, setProgressData] = useState(null);
  const [initialRating, setInitialRating] = useState(0);

  const extractYouTubeId = (url) => {
    try {
      const urlObj = new URL(url);
      if (urlObj.hostname === "youtu.be") return urlObj.pathname.slice(1);
      if (urlObj.searchParams.get("v")) return urlObj.searchParams.get("v");
      if (urlObj.pathname.includes("/embed/")) return urlObj.pathname.split("/embed/")[1];
      return urlObj.pathname.split("/").filter(Boolean).pop();
    } catch {
      return url;
    }
  };

  const makePlayerData = (lecture, chapterIndex, lectureIndex) => ({
    ...lecture,
    chapter: chapterIndex + 1,
    lecture: lectureIndex + 1,
    videoId: extractYouTubeId(lecture.lectureUrl),
  });

  const getFirstPlayableLecture = (course) => {
    for (let chapterIndex = 0; chapterIndex < course.courseContent.length; chapterIndex += 1) {
      const chapter = course.courseContent[chapterIndex];
      const lectureIndex = chapter.chapterContent.findIndex((lecture) => lecture.lectureUrl);
      if (lectureIndex !== -1) {
        return makePlayerData(chapter.chapterContent[lectureIndex], chapterIndex, lectureIndex);
      }
    }
    return null;
  };

  const getCourseData = () => {
    enrolledCourses.forEach((course) => {
      if (course._id === id) {
        setCourseData(course);
        if (!playerData) setPlayerData(getFirstPlayableLecture(course));
        course.courseRatings.forEach((item) => {
          if (!userData) return;
          if(item.userId === userData._id){ setInitialRating(item.rating); }
        })
      }
    });
  };

  const toggleSection = (index) => {
    setOpenSection((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  useEffect(() => {
    if(enrolledCourses.length > 0) getCourseData();
  }, [enrolledCourses, id, userData]);

  useEffect(() => {
    if(userData && enrolledCourses.length === 0) fetchUserEnrolledCourses();
  }, [userData]);

  const markLectureAsCompleted = async (lectureId) => {
    try {
      const token = await getToken()
      const {data} = await axios.post(backendUrl + '/api/user/update-course-progress', {courseId: id, lectureId}, {headers: {Authorization: `Bearer ${token}`}})
      if(data.success){ toast.success(data.message); getCourseProgress(); }
      else { toast.error(data.message); }
    } catch (error) { toast.error(error.message); }
  }

  const getCourseProgress = async () => {
    try {
      const token = await getToken()
      const {data} = await axios.get(backendUrl + '/api/user/get-course-progress', {
        params: { courseId: id }, headers: {Authorization: `Bearer ${token}`}
      })
      if(data.success) setProgressData(data.progressData);
      else toast.error(data.message);
    } catch (error) { toast.error(error.message); }
  }

  const handleRate = async (rating) => {
    try {
      const token = await getToken()
      const {data} = await axios.post(backendUrl + '/api/user/add-rating', {courseId: id, rating}, {headers: {Authorization: `Bearer ${token}`}})
      if(data.success){ toast.success(data.message); fetchUserEnrolledCourses(); }
      else { toast.error(data.message); }
    } catch (error) { toast.error(error.message); }
  }

  useEffect(() => { getCourseProgress(); },[])

  return courseData ? (
    <>
      <div className="pt-20 sm:pt-24 px-4 sm:px-8 md:px-12 lg:px-20 pb-10 
                      flex flex-col-reverse md:grid md:grid-cols-[1fr_1.2fr] gap-8 max-w-7xl mx-auto">
        {/* Left — Course Structure */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Course Structure</h2>
          <div className="pt-4 space-y-2">
            {courseData.courseContent.map((chapter, index) => (
              <div key={index} className="border border-gray-100 bg-white rounded-xl overflow-hidden">
                <div
                  className="flex items-center justify-between px-4 py-3 cursor-pointer select-none 
                            hover:bg-gray-50 transition-colors"
                  onClick={() => toggleSection(index)}
                >
                  <div className="flex items-center gap-2">
                    <svg className={`w-4 h-4 text-gray-400 transform transition-transform ${openSection[index] ? "rotate-180" : ""}`}
                         fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                    <p className="font-medium text-sm text-gray-800">{chapter.chapterTitle}</p>
                  </div>
                  <p className="text-xs text-gray-400 hidden sm:block">
                    {chapter.chapterContent.length} lectures · {calculateChapterTime(chapter)}
                  </p>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${openSection[index] ? "max-h-[500px]" : "max-h-0"}`}>
                  <ul className="px-4 py-2 border-t border-gray-50 space-y-1">
                    {chapter.chapterContent.map((lecture, i) => (
                      <li key={i} className="flex items-center gap-2.5 py-2 px-2 rounded-lg 
                                             hover:bg-primary-50/50 transition-colors">
                        {progressData && progressData.lectureCompleted.includes(lecture.lectureId) ? (
                          <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4 text-primary-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                          </svg>
                        )}
                        <div className="flex items-center justify-between w-full text-sm">
                          <p className="text-gray-700 text-xs sm:text-sm">{lecture.lectureTitle}</p>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {lecture.lectureUrl && (
                              <button
                                onClick={() => setPlayerData(makePlayerData(lecture, index, i))}
                                className="text-xs text-primary-500 font-semibold hover:text-primary-700 
                                          px-2 py-0.5 rounded-md hover:bg-primary-50 transition-colors"
                              >
                                Watch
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

          <div className="flex items-center gap-3 mt-8">
            <h3 className="text-base sm:text-lg font-bold text-gray-900">Rate this course</h3>
            <Rating initialRating={initialRating} onRate={handleRate}/>
          </div>
        </div>

        {/* Right — Video Player */}
        <div className="md:sticky md:top-24 self-start">
          {playerData ? (
            <div>
              <YouTube
                videoId={playerData.videoId}
                opts={{ playerVars: { autoplay: 1 } }}
                iframeClassName="w-full aspect-video rounded-xl"
              />
              <div className="flex justify-between items-center mt-2 gap-2">
                <p className="text-sm text-gray-700 truncate">
                  {playerData.chapter}.{playerData.lecture} {playerData.lectureTitle}
                </p>
                <button onClick={() => markLectureAsCompleted(playerData.lectureId)}
                  className={`text-xs font-semibold flex-shrink-0 px-3 py-1.5 rounded-lg transition-colors ${
                    progressData && progressData.lectureCompleted.includes(playerData.lectureId)
                      ? 'text-green-600 bg-green-50'
                      : 'text-primary-600 bg-primary-50 hover:bg-primary-100'
                  }`}>
                  {progressData && progressData.lectureCompleted.includes(playerData.lectureId) ? "✓ Completed" : "Mark Complete"}
                </button>
              </div>
            </div>
          ) : (
            <img src={courseData.courseThumbnail} alt="" className="w-full rounded-xl shadow-sm" />
          )}
        </div>
      </div>
      <Footer />
    </>
  ) : <Loading />
};

export default Player;
