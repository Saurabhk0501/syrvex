import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "syrvex_admin_session";

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

function json(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

async function handler(
  request: NextRequest,
  context: RouteContext
) {
  const { path } = await context.params;
  const route = path.join("/");
  const method = request.method;

  const apiUrl = process.env.API_BASE_URL;

  if (!apiUrl) {
    return json({ message: "API is not configured." }, 503);
  }

  // Protect state-changing requests against CSRF.

  if (method !== "GET") {
    const allowedOrigin =
      process.env.APP_ORIGIN || request.nextUrl.origin;

    if (request.headers.get("origin") !== allowedOrigin) {
      return json({ message: "Invalid request origin." }, 403);
    }
  }

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
  };

  try {
    // Login

    if (route === "login" && method === "POST") {
      const body = await request.json();

      const response = await fetch(
        `${apiUrl}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
          cache: "no-store",
          redirect: "error",
        }
      );

      if (!response.ok) {
        return json(
          { message: "Login failed. Check your credentials." },
          response.status
        );
      }

      const data = await response.json();

      if (!data.accessToken) {
        return json({ message: "Invalid login response." }, 502);
      }

      const result = json({ success: true });

      result.cookies.set(
        COOKIE_NAME,
        data.accessToken,
        {
          ...cookieOptions,
          maxAge: 30 * 60,
        }
      );

      return result;
    }

    // Logout

    if (route === "logout" && method === "POST") {
      const result = json({ success: true });

      result.cookies.set(COOKIE_NAME, "", {
        ...cookieOptions,
        maxAge: 0,
      });

      return result;
    }

    // Allow only known backend endpoints.

    const guid =
      "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}";

    const isAllowed =
      (method === "GET" &&
        (
          route === "dashboard" ||
          route === "enquiries" ||
          new RegExp(`^enquiries/${guid}$`).test(route)
        )) ||
      (method === "PATCH" &&
        new RegExp(`^enquiries/${guid}/status$`).test(route));

    if (!isAllowed) {
      return json({ message: "Endpoint not found." }, 404);
    }

    const token =
      request.cookies.get(COOKIE_NAME)?.value;

    if (!token) {
      return json({ message: "Please sign in." }, 401);
    }

    const response = await fetch(
      `${apiUrl}/api/admin/${route}${request.nextUrl.search}`,
      {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body:
          method === "PATCH"
            ? JSON.stringify(await request.json())
            : undefined,
        cache: "no-store",
        redirect: "error",
      }
    );

    const data = await response.json();

    const result = json(data, response.status);

    if (response.status === 401) {
      result.cookies.set(COOKIE_NAME, "", {
        ...cookieOptions,
        maxAge: 0,
      });
    }

    return result;

  } catch {
    return json(
      { message: "Unable to communicate with the server." },
      502
    );
  }
}

export {
  handler as GET,
  handler as POST,
  handler as PATCH,
};
