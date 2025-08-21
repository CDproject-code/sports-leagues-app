import { ALL_LEAGUES_URL, BADGE_LOOKUP_URL } from "./endpoints";

export async function fetchAllLeagues() {
  const res = await fetch(ALL_LEAGUES_URL);
  const data = await res.json();
  return data.leagues || [];
}

export async function fetchLeagueBadge(id) {
  const res = await fetch(BADGE_LOOKUP_URL(id));
  const data = await res.json();
  return data?.seasons?.[0]?.strBadge || null;
}
