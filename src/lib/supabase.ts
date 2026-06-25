import { createClient } from "@supabase/supabase-js";
import { SubscriptionState, LaTeXResumeDetails } from "../types";

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || "";
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase configuration is missing (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY). Local storage fallback will be used.");
}

export const supabase = createClient(supabaseUrl || "https://placeholder.supabase.co", supabaseAnonKey || "placeholder");

/**
 * SQL Setup Guide
 * To provision the necessary tables, paste this SQL in the Supabase SQL Editor:
 * 
 * -- 1. Create Subscriptions Table
 * create table if daily_active_user (or custom name):
 * create table if not exists public.user_subscriptions (
 *   user_id text primary key,
 *   tier text not null default 'free',
 *   scans_used integer not null default 0,
 *   scans_limit integer not null default 3,
 *   remaining_credits integer not null default 0,
 *   subscription_active boolean not null default false,
 *   stripe_customer_id text,
 *   updated_at timestamp with time zone default timezone('utc'::text, now()) not null
 * );
 * 
 * -- Enable RLS
 * alter table public.user_subscriptions enable row level security;
 * 
 * -- Setup RLS policies
 * create policy "Users can view their own subscription" 
 *   on public.user_subscriptions for select 
 *   using (true); -- Or auth.uid() matching if using UUIDs, otherwise true for simplified public access.
 * 
 * create policy "Users can upsert their own subscription" 
 *   on public.user_subscriptions for all 
 *   using (true);
 * 
 * -- 2. Create Resumes Table
 * create table if not exists public.user_resumes (
 *   user_id text primary key,
 *   personal_info jsonb not null default '{}'::jsonb,
 *   summary text not null default '',
 *   experience jsonb not null default '[]'::jsonb,
 *   education jsonb not null default '[]'::jsonb,
 *   skills jsonb not null default '[]'::jsonb,
 *   certifications jsonb not null default '[]'::jsonb,
 *   updated_at timestamp with time zone default timezone('utc'::text, now()) not null
 * );
 * 
 * -- Enable RLS
 * alter table public.user_resumes enable row level security;
 * 
 * -- Setup RLS policies
 * create policy "Users can view their own resume" 
 *   on public.user_resumes for select 
 *   using (true);
 * 
 * create policy "Users can upsert their own resume" 
 *   on public.user_resumes for all 
 *   using (true);
 */

// Loads subscription from Supabase user_subscriptions table, with localStorage fallback
export async function getSubscription(userId: string): Promise<SubscriptionState> {
  try {
    const { data, error } = await supabase
      .from("user_subscriptions")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) throw error;

    if (data) {
      return {
        tier: data.tier,
        scansUsed: data.scans_used,
        scansLimit: data.scans_limit,
        remainingCredits: data.remaining_credits,
        subscriptionActive: data.subscription_active,
        stripeCustomerId: data.stripe_customer_id,
      };
    }
  } catch (err) {
    console.warn("Could not fetch subscription from Supabase (tables may not exist). Falling back to localStorage:", err);
  }

  // Fallback to localStorage
  const storedSub = localStorage.getItem(`sub_${userId}`);
  if (storedSub) {
    return JSON.parse(storedSub);
  }

  // Default initial subscription
  const initialSub: SubscriptionState = {
    tier: "free",
    scansUsed: 0,
    scansLimit: 3,
    remainingCredits: 0,
    subscriptionActive: false,
  };
  localStorage.setItem(`sub_${userId}`, JSON.stringify(initialSub));
  return initialSub;
}

// Saves subscription to Supabase user_subscriptions table, with localStorage fallback
export async function saveSubscription(userId: string, sub: SubscriptionState): Promise<void> {
  // Always save to localStorage first
  localStorage.setItem(`sub_${userId}`, JSON.stringify(sub));

  try {
    const { error } = await supabase
      .from("user_subscriptions")
      .upsert({
        user_id: userId,
        tier: sub.tier,
        scans_used: sub.scansUsed,
        scans_limit: sub.scansLimit,
        remaining_credits: sub.remainingCredits,
        subscription_active: sub.subscriptionActive,
        stripe_customer_id: sub.stripeCustomerId,
        updated_at: new Date().toISOString()
      });
    if (error) throw error;
  } catch (err) {
    console.warn("Could not save subscription to Supabase. This is expected if Supabase tables are not set up yet:", err);
  }
}

// Loads LaTeX resume details from Supabase user_resumes table, with localStorage fallback
export async function getResumeDetails(userId: string): Promise<LaTeXResumeDetails | null> {
  try {
    const { data, error } = await supabase
      .from("user_resumes")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) throw error;

    if (data) {
      return {
        personalInfo: data.personal_info,
        summary: data.summary,
        experience: data.experience || [],
        education: data.education || [],
        skills: data.skills || [],
        certifications: data.certifications || [],
      };
    }
  } catch (err) {
    console.warn("Could not fetch resume details from Supabase. Falling back to localStorage:", err);
  }

  // Fallback to localStorage
  const storedResume = localStorage.getItem(`resume_${userId}`);
  return storedResume ? JSON.parse(storedResume) : null;
}

// Saves LaTeX resume details to Supabase user_resumes table, with localStorage fallback
export async function saveResumeDetails(userId: string, details: LaTeXResumeDetails): Promise<void> {
  // Always save to localStorage first
  localStorage.setItem(`resume_${userId}`, JSON.stringify(details));

  try {
    const { error } = await supabase
      .from("user_resumes")
      .upsert({
        user_id: userId,
        personal_info: details.personalInfo,
        summary: details.summary,
        experience: details.experience,
        education: details.education,
        skills: details.skills,
        certifications: details.certifications,
        updated_at: new Date().toISOString()
      });
    if (error) throw error;
  } catch (err) {
    console.warn("Could not save resume details to Supabase. This is expected if Supabase tables are not set up yet:", err);
  }
}
