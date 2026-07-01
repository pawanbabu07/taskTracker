import { Card, CardContent, Grid, Typography } from "@mui/material";

const DashboardStats = ({ tasks }) => {
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "Pending").length;
  const progress = tasks.filter((t) => t.status === "In Progress").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;

  const stats = [
    {
      title: "Total Tasks",
      value: total,
      color: "#1976d2",
    },
    {
      title: "Pending",
      value: pending,
      color: "#f57c00",
    },
    {
      title: "In Progress",
      value: progress,
      color: "#0288d1",
    },
    {
      title: "Completed",
      value: completed,
      color: "#2e7d32",
    },
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {stats.map((item) => (
        <Grid key={item.title} size={{ xs: 12, sm: 6, md: 3 }}>
          <Card
            sx={{
              borderLeft: `6px solid ${item.color}`,
              borderRadius: 3,
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography color="text.secondary" variant="body2">
                {item.title}
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ color: item.color }}
              >
                {item.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default DashboardStats;