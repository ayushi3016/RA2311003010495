import { Tabs, Tab, Box } from "@mui/material";
// The filter options the user can pick from
const FILTERS = ["All", "Placement", "Result", "Event"];
// A tab bar at the top of the page for filtering by notification type
// When user clicks a tab, it updates the filter and resets to page 1
export default function FilterBar({ currentFilter, onFilterChange }) {
  return (
    <Box sx={{ borderBottom: 1, borderColor: "divider", marginBottom: 2 }}>
      <Tabs
        value={currentFilter}
        onChange={(e, newValue) => onFilterChange(newValue)}
        variant="scrollable"
        scrollButtons="auto"
      >
        {FILTERS.map((filter) => (
          <Tab
            key={filter}
            label={filter}
            value={filter}
          />
        ))}
      </Tabs>
    </Box>
  );
}