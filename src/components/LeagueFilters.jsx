import { TextField, MenuItem } from "@mui/material";

export default function LeagueFilters({
  searchValue,
  setSearchValue,
  sportValue,
  setSportValue,
  sports,
}) {
  return (
    <>
      <TextField
        label="Search League"
        variant="outlined"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        sx={{ minWidth: 220, flex: 1 }}
      />
      <TextField
        select
        label="Sport Type"
        variant="outlined"
        value={sportValue}
        onChange={(e) => setSportValue(e.target.value)}
        sx={{ minWidth: 180 }}
      >
        <MenuItem value="">All Sports</MenuItem>
        {sports.map((sport) => (
          <MenuItem key={sport} value={sport}>
            {sport}
          </MenuItem>
        ))}
      </TextField>
    </>
  );
}
