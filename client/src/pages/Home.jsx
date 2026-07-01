import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Stack,
  TextField,
  MenuItem,
  CircularProgress,
  Box,
} from "@mui/material";

import { toast } from "react-toastify";

import Header from "../components/Header";
import Footer from "../components/Footer";
import DashboardStats from "../components/DashboardStats";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

import { getTasks, deleteTask } from "../services/taskService";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  const [loading, setLoading] = useState(false);

  // Load Tasks
  const loadTasks = async () => {
    try {
      setLoading(true);

      const res = await getTasks();

      setTasks(res.data.tasks || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load tasks");
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Delete Task
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(id);
      toast.success("Task deleted successfully");
      loadTasks();
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  // Edit Task
  const handleEdit = (task) => {
    setEditingTask(task);
    setOpen(true);
  };

  // Add Task
  const handleAddTask = () => {
    setEditingTask(null);
    setOpen(true);
  };

  // Search + Filter + Sort
  const filteredTasks = [...tasks]
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) =>
      filter === "All" ? true : task.status === filter
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);

        case "priority": {
          const priorityOrder = {
            High: 1,
            Medium: 2,
            Low: 3,
          };

          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }

        case "title":
          return a.title.localeCompare(b.title);

        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Header onAddTask={handleAddTask} />

      {/* Dashboard Cards */}
      <DashboardStats tasks={tasks} />

      {/* Search / Filter / Sort */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <TextField
          fullWidth
          label="Search Tasks"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              backgroundColor: "#fff",
            },
          }}
        />

        <TextField
          select
          label="Filter Status"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{
            minWidth: 200,
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              backgroundColor: "#fff",
            },
          }}
        >
          <MenuItem value="All">All Tasks</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </TextField>

        <TextField
          select
          label="Sort By"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          sx={{
            minWidth: 180,
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              backgroundColor: "#fff",
            },
          }}
        >
          <MenuItem value="newest">Newest</MenuItem>
          <MenuItem value="oldest">Oldest</MenuItem>
          <MenuItem value="priority">Priority</MenuItem>
          <MenuItem value="title">Title (A-Z)</MenuItem>
        </TextField>
      </Stack>

      {/* Loading */}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: 250,
          }}
        >
          <CircularProgress />
        </Box>
      ) : filteredTasks.length === 0 ? (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
          }}
        >
          <Typography variant="h5" gutterBottom>
            No Tasks Found
          </Typography>

          <Typography color="text.secondary">
            Create your first task to get started.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredTasks.map((task) => (
            <Grid
              key={task._id}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
              }}
            >
              <TaskCard
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Task Form */}
      <TaskForm
        open={open}
        setOpen={setOpen}
        refresh={loadTasks}
        editingTask={editingTask}
        setEditingTask={setEditingTask}
      />

      {/* Footer */}
      <Footer />
    </Container>
  );
};

export default Home;