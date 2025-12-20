import cron from "node-cron";
import { checkReminders } from "./checkReminders";

let started = false;

export function startCron() {
  if (started) {
    console.log("⚠️ Cron already running");
    return;
  }

  started = true;

  cron.schedule("* * * * * *", async () => {
    console.log("⏰ Cron tick");
    await checkReminders();
  });

  console.log("✅ Cron started");
}
