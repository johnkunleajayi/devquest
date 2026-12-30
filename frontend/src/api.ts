const API_BASE = "http://127.0.0.1:8000";

export interface Badge {
  id: string;
  title: string;
  earned: boolean;
}

export interface RewardsResponse {
  user_id: string;
  streak_days: number;
  total_xp: number;
  badges: Badge[];
}

export async function fetchRewards(userId: string): Promise<RewardsResponse> {
  const res = await fetch(`${API_BASE}/api/rewards/${userId}`);
  if (!res.ok) throw new Error("Failed to load rewards");
  return res.json();
}

export async function saveProgress(userId: string, lessonId: string, xpEarned: number) {
  const res = await fetch(`${API_BASE}/api/progress`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: userId,
      lesson_id: lessonId,
      xp_earned: xpEarned,
    }),
  });
  if (!res.ok) throw new Error("Failed to save progress");
  return res.json();
}
