"use client";
import { useState, useEffect } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import NotificationCard from "../../components/NotificationCard";
import { getToken, fetchNotifications, Log } from "../../api/notifications";
import { getTopN } from "../../utils/prioritySort";
import Link from "next/link";

// Helper to get and set read notifications from localStorage
function getReadIds() {
  try {
    return JSON.parse(localStorage.getItem("readNotifications") || "[]");
  } catch {
    return [];
  }
}

function markAsRead(id) {
  const current = getReadIds();
  if (!current.includes(id)) {
    localStorage.setItem("readNotifications", JSON.stringify([...current, id]));
  }
}

// Priority Notifications Page
// Fetches multiple pages and shows the top N most important ones
export default function PriorityPage() {
  const [topN, setTopN] = useState(10);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [readIds, setReadIds] = useState([]);

  // Load readIds only on client to avoid hydration mismatch
  useEffect(() => {
    setReadIds(getReadIds());
  }, []);

  useEffect(() => {
    async function loadPriorityNotifications() {
      setLoading(true);
      setError(null);

      try {
        const token = await getToken();
        Log(token, "frontend", "info", "page", `Loading priority inbox — top ${topN}`);

        // Fetch 5 pages at once to get enough notifications to sort through
        const [p1, p2, p3, p4, p5] = await Promise.all([
          fetchNotifications(token, { limit: 10, page: 1 }),
          fetchNotifications(token, { limit: 10, page: 2 }),
          fetchNotifications(token, { limit: 10, page: 3 }),
          fetchNotifications(token, { limit: 10, page: 4 }),
          fetchNotifications(token, { limit: 10, page: 5 }),
        ]);

        // Combine all pages and apply priority sorting
        const all = [...p1, ...p2, ...p3, ...p4, ...p5];
        const sorted = getTopN(all, topN);
        setNotifications(sorted);

        Log(token, "frontend", "info", "page", `Priority inbox loaded — showing top ${topN}`);

      } catch (err) {
        setError("Failed to load priority notifications. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadPriorityNotifications();
  }, [topN]); // re-run when user changes N

  function handleCardClick(id) {
    markAsRead(id);
    setReadIds(getReadIds());
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Priority Inbox
        </Typography>
        <Link href="/" passHref>
          <Button variant="outlined">All Notifications</Button>
        </Link>
      </Box>

      {/* Dropdown to select how many top notifications to show */}
      <FormControl sx={{ minWidth: 150, mb: 3 }}>
        <InputLabel>Show Top</InputLabel>
        <Select
          value={topN}
          label="Show Top"
          onChange={(e) => setTopN(e.target.value)}
        >
          <MenuItem value={10}>Top 10</MenuItem>
          <MenuItem value={15}>Top 15</MenuItem>
          <MenuItem value={20}>Top 20</MenuItem>
        </Select>
      </FormControl>

      {/* Loading spinner */}
      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Error message */}
      {error && <Alert severity="error">{error}</Alert>}

      {/* Empty state */}
      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No notifications found.</Alert>
      )}

      {/* Priority notification cards with rank numbers */}
      {!loading && notifications.map((n, index) => (
        <Box key={n.ID}>
          <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
            #{index + 1}
          </Typography>
          <NotificationCard
            notification={n}
            isRead={readIds.includes(n.ID)}
            onClick={() => handleCardClick(n.ID)}
          />
        </Box>
      ))}
    </Container>
  );
}