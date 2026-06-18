import React, { useContext, useEffect, useRef, useState } from "react";
import Quill from "quill";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddCourse = () => {

  const {backendUrl, getToken} = useContext(AppContext); 
  const quillRef = useRef(null);
  const editorRef = useRef(null);

  const [courseTitle, setCourseTitle] = useState("");
  const [coursePrice, setCoursePrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [image, setImage] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [currentChapterId, setCurrentChapterId] = useState(null);

  const [lectureDetails, setLectureDetails] = useState({
    lectureTitle: "",
    lectureDuration: "",
    lectureUrl: "",
    isPreviewFree: false,
  });

  // --- Chapter Management Logic ---
  const handleChapter = (action, chapterId) => {
    if (action === "add") {
      const title = prompt("Enter Chapter Name:");
      if (title) {
        const newChapter = {
          chapterId: crypto.randomUUID(),
          chapterTitle: title,
          chapterContent: [],
          collapsed: false,
          chapterOrder:
            chapters.length > 0 ? chapters.slice(-1)[0].chapterOrder + 1 : 1,
        };
        setChapters([...chapters, newChapter]);
      }
    } else if (action === "remove") {
      setChapters(
        chapters.filter((chapter) => chapter.chapterId !== chapterId)
      );
    } else if (action === "toggle") {
      setChapters(
        chapters.map((chapter) =>
          chapter.chapterId === chapterId
            ? { ...chapter, collapsed: !chapter.collapsed }
            : chapter
        )
      );
    }
  };

  const addLecture = () => {
    setChapters(
      chapters.map((chapter) => {
        if (chapter.chapterId === currentChapterId) {
          const newLecture = {
            ...lectureDetails,
            lectureOrder:
              chapter.chapterContent.length > 0
                ? chapter.chapterContent.slice(-1)[0].lectureOrder + 1
                : 1,
            lectureId: crypto.randomUUID(),
          };
          return {
            ...chapter,
            chapterContent: [...chapter.chapterContent, newLecture],
          };
        }
        return chapter;
      })
    );

    // ✅ Reset form after adding lecture
    setShowPopup(false);
    setLectureDetails({
      lectureTitle: "",
      lectureDuration: "",
      lectureUrl: "",
      isPreviewFree: false,
    });
  };

  const handleSubmit = async (e) => {
    // you can send data to backend here
    try {
          e.preventDefault();
          if(!image) {
            toast.error("Please upload a thumbnail image");
          }

          const courseData = {
            courseTitle,
            courseDescription: quillRef.current.root.innerHTML,
            coursePrice: Number(coursePrice),
            discount: Number(discount),
            courseContent: chapters,
          }

          const formData = new FormData();
          formData.append('courseData', JSON.stringify(courseData));
          formData.append('image', image);

          const token = await getToken()
          const {data} = await axios.post(backendUrl + '/api/educator/add-course', formData, {headers: {Authorization: `Bearer ${token}`}})
          if(data.success){
            toast.success(data.message);
            setCourseTitle("");
            setCoursePrice(0);
            setDiscount(0);
            setImage(null);
            setChapters([]);
            quillRef.current.root.innerHTML = "";
          } else {
            toast.error(data.message);
          }
    } catch (error) {
      toast.error(error.message)
      
    }
  };

  const handleLecture = (action, chapterId, lectureIndex) => {
    if (action === "add") {
      setCurrentChapterId(chapterId);
      setShowPopup(true);
    } else if (action === "remove") {
      setChapters(
        chapters.map((chapter) => {
          if (chapter.chapterId === chapterId) {
            return {
              ...chapter,
              chapterContent: chapter.chapterContent.filter(
                (_, index) => index !== lectureIndex
              ),
            };
          }
          return chapter;
        })
      );
    }
  };

  useEffect(() => {
    // initialize quill only once
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
      });
    }
  }, []);

  return (
    <>
      <div className="h-screen overflow-scroll flex flex-col items-start justify-between md:p-8 md:pb-0 p-4 pt-8 pb-0">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 max-w-md w-full text-gray-600"
        >
          {/* Course Title */}
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-gray-700">Course Title</p>
            <input
              onChange={(e) => setCourseTitle(e.target.value)}
              value={courseTitle}
              type="text"
              placeholder="Type here"
              className="outline-none md:py-2.5 py-2 px-3 rounded-lg border border-gray-200 
                         bg-white text-gray-800 
                         placeholder-gray-400 
                         focus:border-primary-500 transition-colors"
              required
            />
          </div>

          {/* Course Description */}
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-gray-700">Course Description</p>
            <div ref={editorRef}></div>
          </div>

          {/* Price & Thumbnail */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-gray-700">Course Price</p>
              <input
                onChange={(e) => setCoursePrice(e.target.value)}
                value={coursePrice}
                type="number"
                placeholder="0"
                className="outline-none md:py-2.5 py-2 w-28 px-3 rounded-lg border border-gray-200 
                           bg-white text-gray-800 
                           placeholder-gray-400 
                           focus:border-primary-500 transition-colors"
                required
              />
            </div>

            <div className="flex md:flex-row flex-col items-center gap-3">
              <p className="text-sm font-medium text-gray-700">Course Thumbnail</p>
              <label
                htmlFor="thumbnailImage"
                className="flex items-center gap-3 cursor-pointer"
              >
                <div className="p-3 bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors">
                  <img
                    src={assets.file_upload_icon}
                    alt=""
                    className="w-5 h-5 invert"
                  />
                </div>
                <input
                  type="file"
                  id="thumbnailImage"
                  onChange={(e) => setImage(e.target.files[0])}
                  accept="image/*"
                  hidden
                />
                {image && (
                  <img
                    className="max-h-10 rounded-lg"
                    src={URL.createObjectURL(image)}
                    alt="thumbnail preview"
                  />
                )}
              </label>
            </div>
          </div>

          {/* Discount */}
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-gray-700">Discount %</p>
            <input
              onChange={(e) => setDiscount(e.target.value)}
              value={discount}
              type="number"
              placeholder="0"
              min={0}
              max={100}
              className="outline-none md:py-2.5 py-2 w-28 px-3 rounded-lg border border-gray-200 
                         bg-white text-gray-800 
                         placeholder-gray-400 
                         focus:border-primary-500 transition-colors"
              required
            />
          </div>

          {/* Chapters */}
          <div>
            {chapters.map((chapter, chapterIndex) => (
              <div
                key={chapter.chapterId}
                className="bg-white border border-gray-200 rounded-xl mb-4 overflow-hidden"
              >
                <div className="flex justify-between items-center p-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <img
                      onClick={() => handleChapter("toggle", chapter.chapterId)}
                      src={assets.dropdown_icon}
                      width={14}
                      alt=""
                      className={`mr-2 cursor-pointer transition-all ${
                        chapter.collapsed && "-rotate-90"
                      }`}
                    />
                    <span className="font-semibold text-gray-800">
                      {chapterIndex + 1}. {chapter.chapterTitle}
                    </span>
                  </div>
                  <span className="text-gray-500 text-sm">
                    {chapter.chapterContent.length} Lectures
                  </span>
                  <img
                    onClick={() => handleChapter("remove", chapter.chapterId)}
                    src={assets.cross_icon}
                    alt="cursor-pointer"
                    className="cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                  />
                </div>
                {!chapter.collapsed && (
                  <div className="p-4 space-y-2">
                    {chapter.chapterContent.map((lecture, lectureIndex) => (
                      <div
                        key={lecture.lectureId}
                        className="flex justify-between items-center text-sm"
                      >
                        <span className="text-gray-700">
                          {lectureIndex + 1}. {lecture.lectureTitle} -{" "}
                          {lecture.lectureDuration} mins -{" "}
                          <a
                            href={lecture.lectureUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary-500 hover:text-primary-400"
                          >
                            Link
                          </a>{" "}
                          - {lecture.isPreviewFree ? "Free Preview" : "Paid"}
                        </span>
                        <img
                          src={assets.cross_icon}
                          alt=""
                          className="cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                          onClick={() =>
                            handleLecture(
                              "remove",
                              chapter.chapterId,
                              lectureIndex
                            )
                          }
                        />
                      </div>
                    ))}
                    <div
                      className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 
                                 px-3 py-2 rounded-lg cursor-pointer text-sm font-medium 
                                 hover:bg-gray-200 transition-colors mt-2"
                      onClick={() => handleLecture("add", chapter.chapterId)}
                    >
                      + Add Lecture
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div
            className="flex justify-center items-center bg-primary-50 text-primary-700
                       border border-primary-200 p-2.5 rounded-xl cursor-pointer 
                       hover:bg-primary-100 transition-colors font-medium text-sm"
            onClick={() => handleChapter("add")}
          >
            + Add Chapter
          </div>

          {/* Popup for adding lecture */}
          {showPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div className="bg-white text-gray-700 p-5 rounded-2xl 
                              relative w-full max-w-80 border border-gray-200 shadow-2xl">
                <h2 className="text-lg font-semibold mb-4 text-gray-800">Add Lecture</h2>

                <div className="mb-3">
                  <p className="text-sm font-medium mb-1">Lecture Title</p>
                  <input
                    type="text"
                    className="block w-full border border-gray-200 rounded-lg py-2 px-3 
                               bg-white text-gray-800 outline-none 
                               focus:border-primary-500 transition-colors"
                    value={lectureDetails.lectureTitle}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        lectureTitle: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3">
                  <p className="text-sm font-medium mb-1">Duration (minutes)</p>
                  <input
                    type="number"
                    className="block w-full border border-gray-200 rounded-lg py-2 px-3 
                               bg-white text-gray-800 outline-none 
                               focus:border-primary-500 transition-colors"
                    value={lectureDetails.lectureDuration}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        lectureDuration: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="mb-3">
                  <p className="text-sm font-medium mb-1">Lecture URL</p>
                  <input
                    type="text"
                    className="block w-full border border-gray-200 rounded-lg py-2 px-3 
                               bg-white text-gray-800 outline-none 
                               focus:border-primary-500 transition-colors"
                    value={lectureDetails.lectureUrl}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        lectureUrl: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="flex items-center gap-3 my-4">
                  <p className="text-sm font-medium">Is Preview Free?</p>
                  <input
                    type="checkbox"
                    className="mt-0.5 scale-125 accent-primary-500"
                    checked={lectureDetails.isPreviewFree}
                    onChange={(e) =>
                      setLectureDetails({
                        ...lectureDetails,
                        isPreviewFree: e.target.checked,
                      })
                    }
                  />
                </div>

                <button
                  onClick={addLecture}
                  type="button"
                  className="w-full btn-primary py-2.5 text-sm"
                >
                  <span>Add</span>
                </button>

                <button
                  onClick={() => setShowPopup(false)}
                  className="absolute top-4 right-4 w-6 h-6 rounded-full bg-gray-100 
                             flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg className="w-3 h-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-max py-2.5 px-8 my-4 text-sm"
          >
            <span>ADD</span>
          </button>
        </form>
      </div>
    </>
  );
};

export default AddCourse;
