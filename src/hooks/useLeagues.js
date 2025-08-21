import { useState, useEffect, useMemo } from "react";
import { fetchAllLeagues, fetchLeagueBadge } from "../api/leagues";

export function useLeagues() {
  const [leagues, setLeagues] = useState([]);
  const [search, setSearch] = useState("");
  const [sportFilter, setSportFilter] = useState("all");
  const [badgeCache, setBadgeCache] = useState({});
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [loadingLeagueId, setLoadingLeagueId] = useState(null);

  useEffect(() => {
    fetchAllLeagues()
      .then((data) => setLeagues(data))
      .catch((err) => console.error("Error fetching leagues", err));
  }, []);

  const filteredLeagues = useMemo(() => {
    return leagues.filter((league) => {
      const matchesSearch = league.strLeague
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesSport =
        sportFilter === "all" || league.strSport === sportFilter;
      return matchesSearch && matchesSport;
    });
  }, [leagues, search, sportFilter]);

  const handleLeagueClick = async (league) => {
    if (badgeCache[league.idLeague]) {
      setSelectedBadge(badgeCache[league.idLeague]);
      return;
    }
    try {
      setLoadingLeagueId(league.idLeague);
      const badge = await fetchLeagueBadge(league.idLeague);
      setBadgeCache((prev) => ({ ...prev, [league.idLeague]: badge }));
      setSelectedBadge(badge);
    } catch (e) {
      console.error("Error fetching badge", e);
    } finally {
      setLoadingLeagueId(null);
    }
  };

  const sports = useMemo(
    () => ["all", ...Array.from(new Set(leagues.map((l) => l.strSport)))],
    [leagues]
  );

  return {
    leagues,
    search,
    setSearch,
    sportFilter,
    setSportFilter,
    filteredLeagues,
    sports,
    selectedBadge,
    badgeCache,
    loadingLeagueId,
    handleLeagueClick,
  };
}
