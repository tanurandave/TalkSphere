/**
 * sync-clerk-users.js
 * -------------------
 * Fetches every user from your Clerk application via the Clerk Backend API
 * and upserts them into MongoDB — exactly as the webhook would do.
 *
 * Use this in local dev when Clerk webhooks can't reach localhost.
 *
 * Run: node src/seeds/sync-clerk-users.js
 */

import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../lib/db.js";
import User from "../models/user.model.js";

const CLERK_SECRET_KEY = process.env.CLERK_SECRET_KEY;

if (!CLERK_SECRET_KEY) {
  console.error("❌  CLERK_SECRET_KEY is missing in .env");
  process.exit(1);
}

async function fetchClerkUsers() {
  console.log("📡  Fetching users from Clerk...");

  const url = "https://api.clerk.com/v1/users?limit=100&order_by=-created_at";

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${CLERK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Clerk API error ${res.status}: ${body}`);
  }

  const data = await res.json();

  // Handle both array response and paginated { data: [...] } response
  return Array.isArray(data) ? data : data.data ?? [];
}

async function syncUsers() {
  await connectDB();

  const clerkUsers = await fetchClerkUsers();

  if (clerkUsers.length === 0) {
    console.log("⚠️  No users found in Clerk. Sign up first, then re-run this script.");
    return;
  }

  console.log(`✅  Found ${clerkUsers.length} Clerk user(s). Syncing to MongoDB...`);

  const ops = clerkUsers.map((u) => {
    const email =
      u.email_addresses?.find((e) => e.id === u.primary_email_address_id)
        ?.email_address ?? u.email_addresses?.[0]?.email_address;

    const fullName =
      [u.first_name, u.last_name].filter(Boolean).join(" ") ||
      u.username ||
      email?.split("@")[0] ||
      "Unknown";

    return {
      updateOne: {
        filter: { clerkId: u.id },
        update: {
          $set: {
            clerkId: u.id,
            email,
            fullName,
            profilePic: u.image_url ?? "",
          },
        },
        upsert: true,
      },
    };
  });

  const result = await User.bulkWrite(ops);

  console.log("\n🎉  Sync complete!");
  console.log(`   Inserted : ${result.upsertedCount}`);
  console.log(`   Updated  : ${result.modifiedCount}`);
  console.log(`   Matched  : ${result.matchedCount}`);

  // Print a summary of who was synced
  console.log("\n📋  Users now in MongoDB:");
  const allUsers = await User.find({}).select("fullName email clerkId").lean();
  allUsers.forEach((u) =>
    console.log(`   • ${u.fullName} (${u.email}) — clerkId: ${u.clerkId}`)
  );
}

syncUsers()
  .catch((err) => {
    console.error("❌  Sync failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.connection.close());
