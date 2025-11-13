const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.get("/callback", (req, res) => {
  const requestToken = req.query.request_token || "";
  const status = req.query.status || "";

  const androidUrl = `myapp://callback?request_token=${requestToken}&status=${status}`;

  console.log("Redirecting to Android:", androidUrl);

  res.send(`
    <html>
      <head>
        <meta http-equiv="refresh" content="0; url='${androidUrl}'" />
      </head>
      <body>
        Redirecting to app…
        <script>
          window.location = "${androidUrl}";
        </script>
      </body>
    </html>
  `);
});

app.get("/", (req, res) => {
  res.send("Zerodha Redirect Service is running.");
});

app.listen(port, () =>
  console.log(`Server running on port ${port}`)
);
