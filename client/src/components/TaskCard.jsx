import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Button,
} from "@mui/material";

const TaskCard = ({ task, onDelete, onEdit }) => {
  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {task.title}
        </Typography>

        <Typography variant="body2" sx={{ mb: 2 }}>
          {task.description}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <Chip
            label={task.priority}
            color={
              task.priority === "High"
                ? "error"
                : task.priority === "Medium"
                ? "warning"
                : "success"
            }
          />

          <Chip
            label={task.status}
            color={
              task.status === "Completed"
                ? "success"
                : task.status === "In Progress"
                ? "warning"
                : "default"
            }
          />
        </Stack>

        <Typography variant="body2" sx={{ mb: 2 }}>
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default TaskCard;