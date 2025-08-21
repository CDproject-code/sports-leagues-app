import { Card, CardContent, CardMedia, Typography, CircularProgress, Box } from "@mui/material";

export default function LeagueCard({ league, badge, loading, onClick }) {
  const handleClick = () => {
    if (league.idLeague) onClick(league.idLeague);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        width: 250,
        height: 350,
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        borderRadius: 3,
        boxShadow: 3,
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": { transform: "scale(1.03)", boxShadow: 6 },
        m: "auto",
      }}
    >
      <Box
        sx={{
          height: 150,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#f5f5f5",
          p: 1,
        }}
      >
        {loading ? (
          <CircularProgress />
        ) : badge ? (
          <CardMedia
            component="img"
            image={badge}
            alt={league.strLeague}
            sx={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
          />
        ) : (
          <Typography variant="caption" color="textSecondary">
            No badge
          </Typography>
        )}
      </Box>

      <CardContent sx={{ textAlign: "center", flexGrow: 1 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom noWrap>
          {league.strLeague}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {league.strSport}
        </Typography>
        {league.strLeagueAlternate && (
          <Typography variant="body2" color="textSecondary" fontStyle="italic" noWrap>
            {league.strLeagueAlternate}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
