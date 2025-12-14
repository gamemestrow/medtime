import { startCron } from "@/lib/startCron";

export async function GET() {
  console.log("🚀 /api/cron route hit");

  startCron();

  return new Response(
    JSON.stringify({ status: "cron started" }),
    { headers: { "Content-Type": "application/json" } }
  );
}