import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Stack,
  MenuItem,
} from "@mui/material";
import { toast } from "react-toastify";

import { createTask, updateTask } from "../services/taskService";

const initialState = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

const TaskForm = ({
  open,
  setOpen,
  refresh,
  editingTask,
  setEditingTask,
}) => {
  const [task, setTask] = useState(initialState);

  useEffect(() => {
    if (editingTask) {
      setTask({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        status: editingTask.status,
        dueDate: editingTask.dueDate
          ? editingTask.dueDate.substring(0, 10)
          : "",
      });
    } else {
      setTask(initialState);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setTask((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClose = () => {
    setTask(initialState);
    setEditingTask(null);
    setOpen(false);
  };

  const handleSubmit = async () => {
    try {
      if (!task.title.trim()) {
        toast.error("Title is required");
        return;
      }

      if (task.description.trim().length < 10) {
        toast.error("Description must be at least 10 characters");
        return;
      }

      if (!task.dueDate) {
        toast.error("Please select a due date");
        return;
      }

      if (editingTask) {
        await updateTask(editingTask._id, task);
        toast.success("Task updated successfully");
      } else {
        await createTask(task);
        toast.success("Task created successfully");
      }

      refresh();
      handleClose();
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {editingTask ? "Edit Task" : "Add New Task"}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 2 }}>
          <TextField
            label="Title"
            name="title"
            value={task.title}
            onChange={handleChange}
            fullWidth
            required
          />

          <TextField
            label="Description"
            name="description"
            value={task.description}
            onChange={handleChange}
            multiline
            rows={4}
            fullWidth
            required
          />

          <TextField
            select
            label="Priority"
            name="priority"
            value={task.priority}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="Low">Low</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="High">High</MenuItem>
          </TextField>

          <TextField
            select
            label="Status"
            name="status"
            value={task.status}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
          </TextField>

          <TextField
            label="Due Date"
            name="dueDate"
            type="date"
            value={task.dueDate}
            onChange={handleChange}
            fullWidth
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleSubmit}
          >
            {editingTask ? "Update Task" : "Create Task"}
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;