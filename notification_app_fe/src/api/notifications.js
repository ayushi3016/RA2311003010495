import axios from "axios";
const BASE_URL = "/api-proxy";
const CREDENTIALS = {
  email: "ag3016@srmist.edu.in",
  name: "ayushi gupta",
  rollNo: "ra2311003010495",
  accessCode: "QkbpxH",
  clientID: "a0cd7891-ca82-44d5-8f7d-11a3fa36d282",
  clientSecret: "AeCpTJmNqURrfpZk"
};
export async function getToken() {
  const res = await axios.post(`${BASE_URL}/auth`, CREDENTIALS);
  return res.data.access_token;
}
export async function fetchNotifications(token, { limit = 10, page = 1, notification_type = "" } = {}) {
  const params = { limit, page };
  if (notification_type) params.notification_type = notification_type;
  const res = await axios.get(`${BASE_URL}/notifications`, {
    headers: { Authorization: `Bearer ${token}` },
    params
  });
  return res.data.notifications || [];
}
export async function Log(token, stack, level, pkg, message) {
  try {
    await axios.post(
      `${BASE_URL}/logs`,
      { stack, level, package: pkg, message },
      { headers: { Authorization: `Bearer ${token}` } }
    );
  } catch (err) {
    console.error("Logging failed:", err.message);
  }
}