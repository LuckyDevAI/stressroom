import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { getStripeEnvironment, isPaymentsConfigured } from "@/lib/stripe";

export type PlanStatus = "trial" | "expired" | "lifetime";

export interface PlanInfo {
  status: PlanStatus | null;
  trialStartedAt: Date | null;
  daysLeft: number;
  loading: boolean;
  refresh: () => Promise<void>;
}

export const usePlan = (): PlanInfo => {
  const { user } = useAuth();
  const [status, setStatus] = useState<PlanStatus | null>(null);
  const [trialStartedAt, setTrialStartedAt] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) {
      setStatus(null);
      setTrialStartedAt(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const env = isPaymentsConfigured() ? getStripeEnvironment() : null;
    const [profileRes, effectiveRes, subRes] = await Promise.all([
      supabase.from("profiles").select("trial_started_at").eq("user_id", user.id).maybeSingle(),
      supabase.rpc("get_effective_plan", { _user_id: user.id }),
      env
        ? supabase
          .from("subscriptions")
          .select("status,current_period_end")
          .eq("user_id", user.id)
          .eq("environment", env)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle()
        : Promise.resolve({ data: null }),
    ]);
    if (profileRes.data?.trial_started_at) {
      setTrialStartedAt(new Date(profileRes.data.trial_started_at));
    }

    const sub = subRes?.data as { status: string; current_period_end: string | null } | null;
    const notExpired = !sub?.current_period_end
      || new Date(sub.current_period_end).getTime() > Date.now();
    const subActive = !!sub
      && notExpired
      && ["active", "trialing", "past_due", "canceled"].includes(sub.status)
      && (sub.status !== "canceled" || !!sub.current_period_end);

    if (subActive) {
      setStatus("lifetime");
    } else if (effectiveRes.data) {
      setStatus(effectiveRes.data as PlanStatus);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const daysLeft = (() => {
    if (status === "lifetime") return Infinity;
    if (!trialStartedAt) return 0;
    const end = trialStartedAt.getTime() + 10 * 24 * 60 * 60 * 1000;
    return Math.max(0, Math.ceil((end - Date.now()) / (1000 * 60 * 60 * 24)));
  })();

  return { status, trialStartedAt, daysLeft, loading, refresh: load };
};