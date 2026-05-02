const http = require("http");
const fs = require("fs");
const data = JSON.stringify({
  email: "ag3016@srmist.edu.in",
  name: "ayushi gupta",
  rollNo: "ra2311003010495",
  accessCode: "QkbpxH",
  clientID: "a0cd7891-ca82-44d5-8f7d-11a3fa36d282",
  clientSecret: "AeCpTJmNqURrfpZk"
});
const options = {
  hostname: "20.207.122.201",
  path: "/evaluation-service/auth",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data),
  },
};
const req = http.request(options, (res) => {
  let body = "";
  res.on("data", (chunk) => (body += chunk));
  res.on("end", () => {
    console.log("Response:", body);
    fs.writeFileSync("token.json", body);
    console.log("Token saved.");
  });
});
req.on("error", (e) => console.error("Something went wrong:", e.message));
req.write(data);
req.end();