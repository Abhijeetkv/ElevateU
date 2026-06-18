import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import Loading from "../../components/student/Loading";
import { toast } from "react-toastify";
import axios from "axios";

const Dashboard = () => {
  const { currency, isEducator, getToken, backendUrl } = useContext(AppContext);
  const [dashboardData, setDashboardData] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const token = await getToken()
      const {data} = await axios.get(backendUrl + '/api/educator/dashboard', {headers: {Authorization: `Bearer ${token}`}})
      if(data.success){ setDashboardData(data.dashboardData); }
      else { toast.error(data.message); }
    } catch (error) { toast.error(error.message); }
  };

  useEffect(() => { if(isEducator) fetchDashboardData(); }, [isEducator]);

  const stats = dashboardData ? [
    {
      label: "Total Enrolments",
      value: dashboardData.enrolledStudentsData?.length || 0,
      icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>,
      color: "primary"
    },
    {
      label: "Total Courses",
      value: dashboardData.totalCourses || 0,
      icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>,
      color: "accent"
    },
    {
      label: "Total Earnings",
      value: `${currency}${dashboardData.totalEarnings || 0}`,
      icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" /></svg>,
      color: "green"
    }
  ] : [];

  const colorMap = {
    primary: { bg: 'bg-primary-50', icon: 'text-primary-500', border: 'border-primary-100' },
    accent: { bg: 'bg-purple-50', icon: 'text-accent-500', border: 'border-purple-100' },
    green: { bg: 'bg-emerald-50', icon: 'text-emerald-500', border: 'border-emerald-100' },
  };

  return dashboardData ? (
    <div className="min-h-screen flex flex-col gap-8 p-5 sm:p-6 md:p-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">Overview of your teaching activity</p>
      </div>

      <div className="flex flex-wrap gap-4 sm:gap-5">
        {stats.map((stat, i) => (
          <div key={i} className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl border ${colorMap[stat.color].border} ${colorMap[stat.color].bg} min-w-[180px] sm:min-w-[200px] transition-all duration-300 hover:shadow-md`}>
            <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${colorMap[stat.color].bg} ${colorMap[stat.color].icon} flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Latest Enrolments</h2>
        <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm max-w-4xl">
          <table className="w-full">
            <thead className="bg-gray-50/80">
              <tr className="text-xs text-gray-500 uppercase tracking-wider">
                <th className="px-5 py-3.5 font-semibold text-center hidden sm:table-cell w-12">#</th>
                <th className="px-5 py-3.5 font-semibold text-left">Student</th>
                <th className="px-5 py-3.5 font-semibold text-left">Course</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {dashboardData.enrolledStudentsData.map((item, index) => (
                <tr key={index} className="border-t border-gray-50 hover:bg-primary-50/30 transition-colors">
                  <td className="px-5 py-3.5 text-center hidden sm:table-cell text-gray-400 text-xs">{index + 1}</td>
                  <td className="px-5 py-3.5 flex items-center gap-3">
                    <img src={item.student.imageUrl} alt="" className="w-8 h-8 rounded-full ring-2 ring-gray-100 object-cover" />
                    <span className="font-medium text-gray-700 truncate">{item.student.name}</span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 truncate">{item.courseTitle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  ) : <Loading />
};

export default Dashboard;
