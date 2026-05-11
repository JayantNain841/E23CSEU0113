import axios from "axios";
const BASE_URL = "http://localhost:5000";
export const fetchNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  let url = `${BASE_URL}/notifications?page=${page}&limit=${limit}`;

  if (type) {
    url += `&type=${type}`;
  }

  const response = await axios.get(url);

  return response.data;
};

export const fetchPriorityNotifications =
  async () => {
    const response = await axios.get(
      `${BASE_URL}/notifications/priority`
    );

    return response.data;
  };