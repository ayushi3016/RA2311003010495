const http = require("http");
const fs = require("fs");

const data = JSON.stringify({
  name: "Ayushi Gupta",  
  email: "ag3016@srmist.edu.in",   
  rollNo: "RA2311003010495",                 
  mobileNo: "7607332001",     
  githubUsername: "ayushi3016", 
  accessCode: "QkbpxH"                
});

const options = {
  hostname: "20.207.122.201",
  path: "/evaluation-service/register",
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
    fs.writeFileSync("credentials.json", body);
    console.log("Credentials saved.");
  });
});

req.on("error", (e) => console.error("Something went wrong:", e.message));
req.write(data);
req.end();