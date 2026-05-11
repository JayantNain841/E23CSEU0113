"use client";

import NotificationCard from "./NotificationCard";

import { Notification } from "../types/notification";

interface Props {
  notifications: Notification[];
}

export default function NotificationList({
  notifications,
}: Props) {
  return (
    <>
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.ID}
          notification={notification}
        />
      ))}
    </>
  );
}