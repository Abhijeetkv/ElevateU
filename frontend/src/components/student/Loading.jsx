import React, { useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';

const Loading = () => {

  const { path } = useParams();
  const navigate = useNavigate();
  const { backendUrl, getToken, fetchUserEnrolledCourses } = useContext(AppContext);

  useEffect(() => {
    const verifyAndRedirect = async () => {
      if (path) {
        try {
          const token = await getToken();
          if (token) {
            // Retry verify-payment up to 5 times (webhook may not have fired yet)
            const MAX_RETRIES = 5;
            const RETRY_DELAY = 2000; // 2 seconds

            for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
              try {
                const { data } = await axios.get(backendUrl + '/api/user/verify-payment', {
                  headers: { Authorization: `Bearer ${token}` }
                });

                if (data.success) {
                  console.log(`Payment verified on attempt ${attempt}`);
                  break;
                }

                // Payment not yet confirmed — wait and retry
                if (attempt < MAX_RETRIES) {
                  console.log(`Payment not confirmed yet, retrying in ${RETRY_DELAY / 1000}s... (attempt ${attempt}/${MAX_RETRIES})`);
                  await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
                }
              } catch (err) {
                console.error(`Verify attempt ${attempt} failed:`, err.message);
                if (attempt < MAX_RETRIES) {
                  await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
                }
              }
            }

            // Refresh enrolled courses after verification attempts
            await fetchUserEnrolledCourses();
          }
        } catch (error) {
          console.error('Payment verification error:', error.message);
        }
        // Navigate to the target page
        navigate(`/${path}`);
      }
    };

    verifyAndRedirect();
  }, [path]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="relative w-16 sm:w-20 aspect-square mx-auto">
          <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent 
                          border-t-primary-500 animate-spin"></div>
        </div>
        {path && (
          <p className="mt-6 text-gray-400 text-sm font-medium animate-pulse">
            Verifying your payment...
          </p>
        )}
      </div>
    </div>
  );
};

export default Loading;
