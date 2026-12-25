import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
const proc = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    ...(existsSync(".next/BUILD_ID") ? ["start"] : ["dev", "--webpack"]),
    "-H",
    "127.0.0.1",
  ],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      DEMO_MODE: "true",
      ALLOW_PAID_AI: "no",
      RAZORPAY_KEY_ID: "",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
);
proc.on("exit", (code) => process.exit(code ?? 0));
