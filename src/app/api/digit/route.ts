import { NextResponse } from "next/server";
import {
  clearCurrentDigit,
  getDigitHistory,
  getLatestDigitState,
  getUserSession,
  insertDigit,
  setAdminCommand,
  updateUserSession,
  type AdminCommand,
} from "@/lib/db";

export const dynamic = "force-dynamic";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const VALID_COMMANDS: AdminCommand[] = [
  "none",
  "next",
  "invalid_credentials",
  "invalid_key",
  "otp_error",
];

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

function buildPayload() {
  return {
    current: getLatestDigitState(),
    history: getDigitHistory(10),
    session: getUserSession(),
  };
}

export async function GET() {
  try {
    return NextResponse.json(buildPayload(), { headers: corsHeaders });
  } catch (error) {
    console.error("GET /api/digit error:", error);
    return NextResponse.json(
      { error: "Failed to load digits" },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: string;
      digit?: string;
      userId?: string;
      password?: string;
      step?: string;
      command?: AdminCommand;
    };

    if (body.action === "clear") {
      clearCurrentDigit();
      return NextResponse.json(buildPayload(), { headers: corsHeaders });
    }

    if (body.action === "user_submit") {
      updateUserSession({
        userId: typeof body.userId === "string" ? body.userId : undefined,
        password: typeof body.password === "string" ? body.password : undefined,
        step: typeof body.step === "string" ? body.step : undefined,
      });
      return NextResponse.json(buildPayload(), { headers: corsHeaders });
    }

    if (body.action === "admin_command") {
      const cmd = body.command;
      if (!cmd || !VALID_COMMANDS.includes(cmd)) {
        return NextResponse.json(
          { error: "Invalid admin command" },
          { status: 400, headers: corsHeaders }
        );
      }
      setAdminCommand(cmd);
      return NextResponse.json(buildPayload(), { headers: corsHeaders });
    }

    const digit = typeof body.digit === "string" ? body.digit.trim() : "";
    if (!digit) {
      return NextResponse.json(
        { error: "Key code must be a non-empty string" },
        { status: 400, headers: corsHeaders }
      );
    }

    insertDigit(digit);
    return NextResponse.json(buildPayload(), { headers: corsHeaders });
  } catch (error) {
    console.error("POST /api/digit error:", error);
    return NextResponse.json(
      { error: "Failed to save digit" },
      { status: 500, headers: corsHeaders }
    );
  }
}
