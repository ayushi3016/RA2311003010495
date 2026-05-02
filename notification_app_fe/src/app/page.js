"use client";
import { useState, useEffect } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import NotificationCard from "../components/NotificationCard";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import useNotifications from "../hooks/useNotifications";
import Link from "next/link";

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

export default function AllNotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [readIds, setReadIds] = useState([]);

  // Load readIds only on client side to avoid hydration mismatch
  useEffect(() => {
    setReadIds(getReadIds());
  }, []);

  const { notifications, loading, error } = useNotifications({
    limit: 10,
    page,
    notification_type: filter === "All" ? "" : filter
  });

  function handleCardClick(id) {
    markAsRead(id);
    setReadIds(getReadIds());
  }

  function handleFilterChange(newFilter) {
    setFilter(newFilter);
    setPage(1);
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">
          Notifications
        </Typography>
        <Link href="/priority" passHref>
          <Button variant="contained" color="primary">
            Priority Inbox
          </Button>
        </Link>
      </Box>

      <FilterBar currentFilter={filter} onFilterChange={handleFilterChange} />

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No notifications found.</Alert>
      )}

      {!loading && notifications.map((n) => (
        <NotificationCard
          key={n.ID}
          notification={n}
          isRead={readIds.includes(n.ID)}
          onClick={() => handleCardClick(n.ID)}
        />
      ))}

      {!loading && (
        <Pagination
          page={page}
          onPageChange={setPage}
          hasMore={notifications.length === 10}
        />
      )}
    </Container>
  );
}