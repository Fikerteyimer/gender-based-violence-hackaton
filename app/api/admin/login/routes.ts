
import { NextRequest, NextResponse } from "next/server";

const API_URL =
  "https://gbv-backend-5x51.onrender.com/api/v1";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = body.email?.trim();
    const password = body.password;

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 }
      );
    }

    // Step 1: Authenticate with the backend
    const loginResponse = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    const loginData = await loginResponse.json();

    if (!loginResponse.ok) {
      return NextResponse.json(
        {
          message:
            loginData.message ||
            loginData.error ||
            "Invalid email or password.",
        },
        { status: loginResponse.status }
      );
    }

    // Support common token response structures.
    const token =
      loginData.token ||
      loginData.accessToken ||
      loginData.data?.token ||
      loginData.data?.accessToken;

    if (!token || typeof token !== "string") {
      return NextResponse.json(
        { message: "The backend did not return an authentication token." },
        { status: 502 }
      );
    }

    // Step 2: Verify the authenticated account
    const profileResponse = await fetch(`${API_URL}/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const profileData = await profileResponse.json();

    if (!profileResponse.ok) {
      return NextResponse.json(
        { message: "Could not verify your account." },
        { status: 401 }
      );
    }

    // Step 3: Check administrator role
    const user =
      profileData.user ||
      profileData.data?.user ||
      profileData.data ||
      profileData;

    const role = String(
      user.role || user.userType || user.accountType || ""
    ).toLowerCase();

    if (role !== "admin" && role !== "administrator") {
      return NextResponse.json(
        { message: "Access denied. Administrator account required." },
        { status: 403 }
      );
    }

    // Step 4: Store the backend token securely
    const response = NextResponse.json({
      success: true,
      message: "Login successful.",
    });

    response.cookies.set("tsema_admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      { message: "Unable to connect to the authentication server." },
      { status: 500 }
    );
  }
}
