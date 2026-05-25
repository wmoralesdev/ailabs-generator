import {
  createStartHandler,
  defaultStreamHandler,
} from "@tanstack/react-start/server"
import { createServerEntry } from "@tanstack/react-start/server-entry"
import type { Register } from "@tanstack/react-router"
import type { RequestHandler } from "@tanstack/react-start/server"

import {
  AUTH_API_PATH,
  AUTH_COOKIE_NAME,
  getSessionToken,
  hasValidSessionCookie,
  verifyPassword,
} from "@/lib/generator-password-auth"

const inner = createStartHandler(defaultStreamHandler)

function loginPageHtml(): string {
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="color-scheme" content="dark"/>
  <title>Ai /abs Generator</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&amp;family=Space+Grotesk:wght@400;500;600;700&amp;display=swap"/>
  <style>
    :root {
      color-scheme: dark;
      --background: oklch(0.2178 0 0);
      --foreground: oklch(0.9688 0.007 106.52);
      --card: oklch(0.2562 0 0);
      --card-foreground: oklch(0.9688 0.007 106.52);
      --primary: #8B7BC7;
      --primary-foreground: oklch(1 0 0);
      --muted-foreground: oklch(0.6401 0 0);
      --border: oklch(0.2972 0 0);
      --input: oklch(0.2972 0 0);
      --ring: #A78BFA;
      --radius: 0.625rem;
    }
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 1rem;
      font-family: 'Inter', system-ui, sans-serif;
      font-size: 16px;
      background: var(--background);
      color: var(--foreground);
    }
    .card {
      width: min(100% - 2rem, 24rem);
      padding: 1.75rem;
      border-radius: var(--radius);
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--card-foreground);
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.28);
    }
    .eyebrow {
      margin: 0 0 0.35rem;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--primary);
    }
    h1 {
      margin: 0 0 0.5rem;
      font-family: 'Space Grotesk', 'Inter', sans-serif;
      font-size: 1.5rem;
      font-weight: 500;
      line-height: 1.2;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    .desc {
      margin: 0 0 1.25rem;
      font-size: 0.875rem;
      font-weight: 300;
      color: var(--muted-foreground);
      line-height: 1.45;
      text-wrap: pretty;
    }
    .brand-lockup {
      margin: 0 0 1.25rem;
      font-family: 'Space Grotesk', 'Inter', sans-serif;
      font-size: 1.125rem;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .brand-lockup .brand-ai { color: var(--primary); }
    .brand-lockup .brand-slash { color: var(--muted-foreground); }
    .brand-lockup .brand-abs { color: var(--foreground); }
    label {
      display: block;
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--muted-foreground);
      margin-bottom: 0.35rem;
    }
    input[type="password"] {
      width: 100%;
      padding: 0.5rem 0.625rem;
      border-radius: calc(var(--radius) - 2px);
      border: 1px solid var(--input);
      background: color-mix(in oklch, var(--background) 85%, transparent);
      color: var(--foreground);
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.25rem;
      outline: none;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    input[type="password"]::placeholder {
      color: var(--muted-foreground);
      opacity: 0.8;
    }
    input[type="password"]:focus-visible {
      border-color: color-mix(in srgb, var(--ring) 55%, var(--border));
      box-shadow: 0 0 0 1px color-mix(in srgb, var(--ring) 45%, transparent);
    }
    .submit {
      margin-top: 1rem;
      width: 100%;
      height: 2.25rem;
      padding: 0 0.625rem;
      border-radius: calc(var(--radius) - 2px);
      border: 1px solid color-mix(in srgb, var(--primary) 25%, transparent);
      background: var(--primary);
      color: var(--primary-foreground);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1;
      cursor: pointer;
      box-shadow: 0 4px 14px color-mix(in srgb, var(--primary) 25%, transparent);
      transition: border-color 0.15s, box-shadow 0.15s, filter 0.15s;
    }
    .submit:hover {
      border-color: color-mix(in srgb, var(--primary-foreground) 25%, transparent);
      box-shadow: 0 6px 20px color-mix(in srgb, var(--primary) 40%, transparent);
      filter: brightness(1.04);
    }
    .submit:focus-visible {
      outline: none;
      box-shadow:
        0 0 0 1px color-mix(in srgb, var(--ring) 50%, transparent),
        0 4px 14px color-mix(in srgb, var(--primary) 25%, transparent);
    }
  </style>
</head>
<body>
  <div class="card">
    <p class="eyebrow">Access</p>
    <h1>Generator</h1>
    <p class="brand-lockup" aria-label="Ai /abs">
      <span class="brand-ai">Ai</span><span class="brand-slash"> /</span><span class="brand-abs">abs</span>
    </p>
    <p class="desc">Enter the workspace password to continue.</p>
    <form method="post" action="${AUTH_API_PATH}">
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" placeholder="Password" required autofocus />
      <button class="submit" type="submit">Continue</button>
    </form>
  </div>
</body>
</html>`
}

async function readPasswordFromBody(request: Request): Promise<string | undefined> {
  const ct = request.headers.get("content-type") ?? ""
  if (ct.includes("application/json")) {
    const body: unknown = await request.json().catch(() => null)
    if (
      body &&
      typeof body === "object" &&
      "password" in body &&
      typeof (body as { password: unknown }).password === "string"
    ) {
      return (body as { password: string }).password
    }
    return undefined
  }
  if (
    ct.includes("application/x-www-form-urlencoded") ||
    ct.includes("multipart/form-data")
  ) {
    const form = await request.formData().catch(() => null)
    const v = form?.get("password")
    return typeof v === "string" ? v : undefined
  }
  const text = await request.text().catch(() => "")
  if (!text) return undefined
  try {
    const parsed: unknown = JSON.parse(text)
    if (
      parsed &&
      typeof parsed === "object" &&
      "password" in parsed &&
      typeof (parsed as { password: unknown }).password === "string"
    ) {
      return (parsed as { password: string }).password
    }
  } catch {
    const params = new URLSearchParams(text)
    return params.get("password") ?? undefined
  }
  return undefined
}

const fetch: RequestHandler<Register> = async (request, opts) => {
  const password = process.env.PASSWORD
  if (!password) {
    return inner(request, opts)
  }

  const url = new URL(request.url)

  if (request.method === "POST" && url.pathname === AUTH_API_PATH) {
    const submitted = await readPasswordFromBody(request)
    if (submitted === undefined || !verifyPassword(submitted, password)) {
      return new Response("Invalid password", {
        status: 401,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      })
    }
    const token = getSessionToken(password)
    const secure = url.protocol === "https:"
    const cookie = [
      `${AUTH_COOKIE_NAME}=${token}`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      `Max-Age=${60 * 60 * 24 * 30}`,
      ...(secure ? ["Secure"] : []),
    ].join("; ")
    return new Response(null, {
      status: 302,
      headers: {
        "Set-Cookie": cookie,
        Location: "/",
      },
    })
  }

  if (hasValidSessionCookie(request.headers.get("cookie"), password)) {
    return inner(request, opts)
  }

  if (request.method === "GET" || request.method === "HEAD") {
    return new Response(loginPageHtml(), {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    })
  }

  return new Response("Unauthorized", {
    status: 401,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}

export default createServerEntry({ fetch })
