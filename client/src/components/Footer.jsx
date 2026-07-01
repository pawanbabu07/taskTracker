import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        mt: 6,
        py: 3,
        textAlign: "center",
        color: "gray",
      }}
    >
      <Typography variant="body2">
        © 2026 Task Tracker • Built with React, Express, MongoDB & Material UI
      </Typography>
    </Box>
  );
};

export default Footer;