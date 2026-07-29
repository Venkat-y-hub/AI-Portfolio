import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { apiClient } from "../services/api";

export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    const logVisit = async () => {
      try {
        await apiClient("/analytics/log", {
          body: {
            page_route: location.pathname
          }
        });
      } catch (error) {
        console.warn("Analytics tracker offline:", error.message);
      }
    };

    logVisit();
  }, [location.pathname]);
};
