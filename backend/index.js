require("dotenv/config");
const createApp = require("./src/app");

const app = createApp();
const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log(`Property HQ backend listening on port ${port}`);
  // The daily job (notifications' daily summary; docs/notifications.md): a
  // timer here while the app runs locally, a scheduled job once deployed.
  require("./src/lib/notifications").startDailyTimer();
});
