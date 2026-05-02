const http = require("http");

// Your credentials
const CREDENTIALS = {
  email: "ag3016@srmist.edu.in",
  name: "ayushi gupta",
  rollNo: "RA2311003010495",
  accessCode: "QkbpxH",
  clientID: "a0cd7891-ca82-44d5-8f7d-11a3fa36d282",
  clientSecret: "AeCpTJmNqURrfpZk"
};

// Fetch a fresh token every time
function getToken() {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(CREDENTIALS);
    const options = {
      hostname: "20.207.122.201",
      path: "/evaluation-service/auth",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(data)
      }
    };
    const req = http.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        try {
          const parsed = JSON.parse(body);
          resolve(parsed.access_token);
        } catch {
          reject("Could not get token");
        }
      });
    });
    req.on("error", reject);
    req.write(data);
    req.end();
  });
}

function Log(token, stack, level, pkg, message) {
  const data = JSON.stringify({ stack, level, package: pkg, message });
  const options = {
    hostname: "20.207.122.201",
    path: "/evaluation-service/logs",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data),
      "Authorization": `Bearer ${token}`
    },
  };
  const req = http.request(options, (res) => {
    let body = "";
    res.on("data", (chunk) => (body += chunk));
    res.on("end", () => console.log(`[LOG][${level.toUpperCase()}] ${message}`));
  });
  req.on("error", (e) => console.error("Log failed:", e.message));
  req.write(data);
  req.end();
}

const TYPE_WEIGHT = { Placement: 3, Result: 2, Event: 1 };

function fetchNotifications(token, limit, page) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "20.207.122.201",
      path: `/evaluation-service/notifications?limit=${limit}&page=${page}`,
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` }
    };
    const req = http.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
  console.log("Notifications raw response:", body);
  try {
    const parsed = JSON.parse(body);
    resolve(parsed.notifications || []);
        } catch {
          reject("Could not read notifications");
        }
      });
    });
    req.on("error", reject);
    req.end();
  });
}

function getTopN(notifications, n) {
  return notifications
    .sort((a, b) => {
      const weightDiff = (TYPE_WEIGHT[b.Type] || 0) - (TYPE_WEIGHT[a.Type] || 0);
      if (weightDiff !== 0) return weightDiff;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, n);
}

async function main() {
  const N = 10;

  console.log("Getting fresh token...");
  const token = await getToken();
  console.log("Token ready!");

  Log(token, "backend", "info", "utils", `Starting priority inbox — fetching top ${N} notifications`);

  try {
    // Fetch multiple pages to get enough notifications to sort through
    const page1 = await fetchNotifications(token, 10, 1);
    const page2 = await fetchNotifications(token, 10, 2);
    const page3 = await fetchNotifications(token, 10, 3);
    const page4 = await fetchNotifications(token, 10, 4);
    const page5 = await fetchNotifications(token, 10, 5);
    const notifications = [...page1, ...page2, ...page3, ...page4, ...page5];
    Log(token, "backend", "info", "utils", `Got ${notifications.length} notifications from API`);

    const topN = getTopN(notifications, N);

    console.log(`\n Top ${N} Priority Notifications:\n`);
    topN.forEach((n, i) => {
      console.log(`${i + 1}. [${n.Type}] ${n.Message} — ${n.Timestamp}`);
    });

    Log(token, "backend", "info", "utils", "Priority inbox displayed successfully");

  } catch (err) {
    Log(token, "backend", "error", "utils", `Failed: ${err}`);
    console.error("Error:", err);
  }
}

main();