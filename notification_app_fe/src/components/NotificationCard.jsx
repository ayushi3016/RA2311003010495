"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";

// Color for each notification type
const TYPE_COLORS = {
  Placement: "success",
  Result: "warning",
  Event: "info"
};

export default function NotificationCard({ notification, isRead, onClick }) {
  const { Type, Message, Timestamp } = notification;

  return (
    <Card
      onClick={onClick}
      sx={{
        marginBottom: 2,
        cursor: "pointer",
        backgroundColor: isRead ? "white" : "#f0f7ff",
        borderLeft: isRead ? "4px solid #e0e0e0" : "4px solid #1976d2",
        "&:hover": { boxShadow: 4 }
      }}
    >
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
          <Chip label={Type} color={TYPE_COLORS[Type] || "default"} size="small" />
          {!isRead && <Chip label="New" color="primary" size="small" variant="outlined" />}
        </Box>
        <Typography variant="body1" fontWeight={isRead ? "normal" : "bold"} gutterBottom>
          {Message}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {Timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
}