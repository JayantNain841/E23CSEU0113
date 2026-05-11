"use client";

import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import {
  Container,
  Typography,
  CircularProgress,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
} from "@mui/material";

import NotificationList from "../components/NotificationList";

import { fetchNotifications } from "../services/notificationService";

import { Notification } from "../types/notification";

export default function Home() {
  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [page, setPage] =
    useState(1);

  const [total, setTotal] =
    useState(0);

  const [type, setType] =
    useState("");

  const limit = 10;

  const loadNotifications = async () => {
    try {
      setLoading(true);

      console.log(
        "Fetching latest notifications..."
      );

      const response =
        await fetchNotifications(
          page,
          limit,
          type
        );

      setNotifications(response.data);

      setTotal(response.total);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();

    const interval = setInterval(() => {
      loadNotifications();
    }, 10000);

    return () =>
      clearInterval(interval);

  }, [page, type]);

  return (
    <>
      <Navbar />

      <Container
        maxWidth="md"
        sx={{
          mt: 5,
          mb: 5,
          minHeight: "100vh",
          backgroundColor: "#ffffff",
          py: 4,
          px: 4,
          borderRadius: 4,
          boxShadow: 3,
        }}
      >
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#111827",
            mb: 4,
          }}
        >
          Notification Dashboard
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <FormControl
            sx={{
              minWidth: 220,
              backgroundColor: "white",
              borderRadius: 2,
            }}
            size="small"
          >
            <InputLabel
              sx={{
                backgroundColor: "white",
                px: 1,
              }}
            >
              Filter Type
            </InputLabel>

            <Select
              value={type}
              label="Filter Type"
              onChange={(e) => {
                setType(
                  e.target.value
                );

                setPage(1);
              }}
            >
              <MenuItem value="">
                All
              </MenuItem>

              <MenuItem value="Event">
                Event
              </MenuItem>

              <MenuItem value="Result">
                Result
              </MenuItem>

              <MenuItem value="Placement">
                Placement
              </MenuItem>
            </Select>
          </FormControl>
        </Box>

        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 10,
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <NotificationList
              notifications={notifications}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 5,
              }}
            >
              <Pagination
                count={Math.ceil(
                  total / limit
                )}
                page={page}
                onChange={(
                  _,
                  value
                ) => setPage(value)}
                color="primary"
              />
            </Box>
          </>
        )}
      </Container>
    </>
  );
}