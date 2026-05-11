"use client";

import {
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

import { Notification } from "../types/notification";

interface Props {
  notification: Notification;
}

export default function NotificationCard({
  notification,
}: Props) {
  const getColor = () => {
    switch (notification.Type) {
      case "Placement":
        return "success";

      case "Result":
        return "primary";

      case "Event":
        return "warning";

      default:
        return "default";
    }
  };

  return (
    <Card
      sx={{
        marginBottom: 3,
        borderRadius: 3,
        boxShadow: 4,
        transition: "0.3s",
        backgroundColor: "#f5f5f5",

        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 8,
        },
      }}
    >
      <CardContent>
        <Chip
          label={notification.Type}
          color={getColor()}
          sx={{ marginBottom: 2 }}
        />

        <Typography variant="h6">
          {notification.Message}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ marginTop: 1 }}
        >
          {new Date(
            notification.Timestamp
          ).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}