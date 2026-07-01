const handleDelete = async (id) => {
  if (!window.confirm("Delete this task?")) return;

  try {
    await deleteTask(id);
    loadTasks();
  } catch (error) {
    console.error(error);
  }
};