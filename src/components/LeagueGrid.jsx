import { Grid } from "@mui/material";
import LeagueCard from "./LeagueCard";

export default function LeagueGrid({ leagues, badgeCache, loadingLeagueId, onCardClick }) {
  return (
    <Grid container spacing={3} justifyContent="center">
      {leagues.map((league) => (
        <Grid item key={league.idLeague}>
          <LeagueCard
            league={league}
            badge={badgeCache[league.idLeague]}
            loading={loadingLeagueId === league.idLeague}
            onClick={onCardClick}
          />
        </Grid>
      ))}
    </Grid>
  );
}
