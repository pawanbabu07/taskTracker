import React from "react";
import { Box, Typography, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const Header = ({ onAddTask }) => {
  return (
    <Box>
      <Typography variant="h4">Task Tracker</Typography>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onAddTask}
      >
        Add Task
      </Button>
    </Box>
  );
};

export default Header;