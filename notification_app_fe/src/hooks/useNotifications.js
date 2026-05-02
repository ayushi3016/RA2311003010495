import { useState, useEffect } from "react";
import { getToken, fetchNotifications, Log } from "../api/notifications";
// This hook handles all the notification fetching logic
// Any page that needs notifications just calls this hook
export default function useNotifications({ limit = 10, page = 1, notification_type = "" }) {
  const [notifications, setNotifications] = useState([]); // the list of notifications
  const [loading, setLoading] = useState(true);           // are we still fetching?
  const [error, setError] = useState(null);               // did something go wrong?
  const [token, setToken] = useState(null);               // store token so we don't refetch it

  useEffect(() => {
    async function loadNotifications() {
      setLoading(true);
      setError(null);
      try {
        // Get a fresh token first
        const freshToken = token || await getToken();
        if (!token) setToken(freshToken);
        Log(freshToken, "frontend", "info", "hook", `Fetching notifications — page ${page}, limit ${limit}, type: ${notification_type || "all"}`);
        const data = await fetchNotifications(freshToken, { limit, page, notification_type });
        setNotifications(data);
        Log(freshToken, "frontend", "info", "hook", `Successfully loaded ${data.length} notifications`);
      } catch (err) {
        // If anything fails, show an error message instead of crashing
        setError("Failed to load notifications. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadNotifications();
  }, [limit, page, notification_type]); 
  return { notifications, loading, error, token };
}