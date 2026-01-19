import { init } from "@instantdb/react";

// This pulls the ID from your .env.local file automatically
const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID!;

export const db = init({ appId: APP_ID });