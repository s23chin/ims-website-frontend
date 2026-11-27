import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    const isMobile =
      window.innerWidth <= 900 ||
      /Mobi|Android|iPhone|iPad|iPod|Mobile/i.test(
        navigator.userAgent
      );

    const data = {
      page_url: location.pathname,
      activity_type: "page_visit",
      device: isMobile ? "Mobile" : "Desktop",
      browser: navigator.userAgent,
    };

    console.log("Sending tracking data:", data);

    fetch("https://ims-backend-zlsi.onrender.com/api/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        console.log("Tracking Success:", result);
      })
      .catch((error) => {
        console.log("Tracking failed:", error);
      });
  }, [location.pathname]);

  return null;
};

export default AnalyticsTracker;