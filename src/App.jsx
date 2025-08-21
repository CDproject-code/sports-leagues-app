import { useEffect, useState } from "react";
import { Container, Box, Typography } from "@mui/material";
import LeagueFilters from "./components/LeagueFilters";
import LeagueGrid from "./components/LeagueGrid";
import { fetchAllLeagues, fetchLeagueBadge } from "./api/leagues";

export default function App() {
  const [leagues, setLeagues] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [sportValue, setSportValue] = useState("");
  const [badgeCache, setBadgeCache] = useState({});
  const [loadingLeagueId, setLoadingLeagueId] = useState(null);

  useEffect(() => {
    fetchAllLeagues().then(setLeagues);
  }, []);

  const sports = [...new Set(leagues.map((l) => l.strSport))];

  const filteredLeagues = leagues.filter((l) => {
    const matchName = l.strLeague.toLowerCase().includes(searchValue.toLowerCase());
    const matchSport = sportValue ? l.strSport === sportValue : true;
    return matchName && matchSport;
  });

  const handleCardClick = async (id) => {
    if (badgeCache[id]) return;

    setLoadingLeagueId(id);
    const badge = await fetchLeagueBadge(id);
    setBadgeCache((prev) => ({ ...prev, [id]: badge }));
    setLoadingLeagueId(null);
  };

  return (
    <Container maxWidth="lg">
      
      <Typography variant="h4" fontWeight={700} mb={3} mt={3} textAlign={"center"}>
        Sports Leagues
      </Typography>

      
      <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
        <LeagueFilters
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          sportValue={sportValue}
          setSportValue={setSportValue}
          sports={sports}
        />
      </Box>

      
      <LeagueGrid
        leagues={filteredLeagues}
        badgeCache={badgeCache}
        loadingLeagueId={loadingLeagueId}
        onCardClick={handleCardClick}
      />
    </Container>
  );
}
