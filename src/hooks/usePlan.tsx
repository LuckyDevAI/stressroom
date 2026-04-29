import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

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
    const [profileRes, effectiveRes] = await Promise.all([
      supabase.from("profiles").select("trial_started_at").eq("user_id", user.id).maybeSingle(),
      supabase.rpc("get_effective_plan", { _user_id: user.id }),
    ]);
    if (profileRes.data?.trial_started_at) {
      setTrialStartedAt(new Date(profileRes.data.trial_started_at));
    }
    if (effectiveRes.data) {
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