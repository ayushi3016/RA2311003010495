import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function Pagination({ page, onPageChange, hasMore }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2, mt: 3 }}>
      <Button variant="outlined" onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        Previous
      </Button>
      <Typography variant="body1">Page {page}</Typography>
      <Button variant="outlined" onClick={() => onPageChange(page + 1)} disabled={!hasMore}>
        Next
      </Button>
    </Box>
  );
}