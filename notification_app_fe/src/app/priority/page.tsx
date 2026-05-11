"use client";

import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import Navbar from "../../components/Navbar";

import NotificationList from "../../components/NotificationList";

import { fetchPriorityNotifications } from "../../services/notificationService";

import { Notification } from "../../types/notification";

export default function PriorityPage() {
  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const response =
        await fetchPriorityNotifications();

      setNotifications(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <Container
      maxWidth="md"
      sx={{
        mt: 5,
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        py: 4,
        borderRadius: 3,
        }}
        >
        <Typography
          variant="h3"
          gutterBottom
          sx={{ fontWeight: "bold" }}
        >
          Priority Inbox
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          <NotificationList
            notifications={notifications}
          />
        )}
      </Container>
    </>
  );
}