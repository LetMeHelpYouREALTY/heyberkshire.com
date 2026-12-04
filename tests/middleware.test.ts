import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";

describe("middleware", () => {
  it("forwards x-domain and x-pathname on request headers for Server Components", () => {
    const request = new NextRequest(
      "https://www.heyberkshire.com/neighborhoods/summerlin",
      {
        headers: {
          host: "www.heyberkshire.com",
        },
      },
    );

    const response = middleware(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("x-middleware-request-x-domain")).toBe(
      "www.heyberkshire.com",
    );
    expect(response.headers.get("x-middleware-request-x-pathname")).toBe(
      "/neighborhoods/summerlin",
    );
  });

  it("overwrites spoofed incoming x-domain and x-pathname headers", () => {
    const request = new NextRequest("https://www.heyberkshire.com/contact", {
      headers: {
        host: "www.heyberkshire.com",
        "x-domain": "evil.example.com",
        "x-pathname": "/spoofed",
      },
    });

    const response = middleware(request);

    expect(response.headers.get("x-middleware-request-x-domain")).toBe(
      "www.heyberkshire.com",
    );
    expect(response.headers.get("x-middleware-request-x-pathname")).toBe(
      "/contact",
    );
  });

  it("301-redirects live feeder domains to their canonical target", () => {
    const request = new NextRequest("https://drjanetduffy.com/listings", {
      headers: {
        host: "drjanetduffy.com",
      },
    });

    const response = middleware(request);

    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(
      "https://www.drjanduffy.com/",
    );
  });
});
