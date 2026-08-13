import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    // Capture unhandled errors and rejections as exception events.
    capture_exceptions: true,
    defaults: "2025-05-24",
  });
}

export default posthog;
