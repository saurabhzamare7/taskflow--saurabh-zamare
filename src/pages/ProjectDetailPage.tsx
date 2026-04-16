import React, { useState } from 'react';
import {
  Container,
  Box,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Snackbar,
  Tabs,
  Tab,
  Card,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask, useProject } from '../hooks/useApi.js';
import { TaskCard } from '../components/TaskCard.js';
import { TaskModal } from '../components/TaskModal.js';
import type { Task, TaskStatus, UpdateTaskRequest } from '../types/index.js';

export const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { data: project, isLoading: projectLoading } = useProject(projectId || '');
  const { data: tasks, isLoading: tasksLoading, error: tasksError } = useTasks(projectId || '');
  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', type: 'success' as 'success' | 'error' });

  const filteredTasks = tasks?.filter(
    (task) => filterStatus === 'all' || task.status === filterStatus
  ) || [];

  const handleOpenModal = (task?: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingTask(undefined);
  };

  const handleSaveTask = async (formData: any) => {
    try {
      if (editingTask) {
        await updateTaskMutation.mutateAsync({
          id: editingTask.id,
          data: formData as UpdateTaskRequest,
        });
        setSnackbar({ open: true, message: 'Task updated successfully!', type: 'success' });
      } else {
        await createTaskMutation.mutateAsync({
          ...formData,
          projectId: projectId || '',
        });
        setSnackbar({ open: true, message: 'Task created successfully!', type: 'success' });
      }
      handleCloseModal();
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to save task', type: 'error' });
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTaskMutation.mutateAsync(taskId);
        setSnackbar({ open: true, message: 'Task deleted successfully!', type: 'success' });
      } catch (error) {
        setSnackbar({ open: true, message: 'Failed to delete task', type: 'error' });
      }
    }
  };

  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    try {
      await updateTaskMutation.mutateAsync({
        id: taskId,
        data: { status: newStatus },
      });
      setSnackbar({ open: true, message: 'Task status updated!', type: 'success' });
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to update task status', type: 'error' });
    }
  };

  if (projectLoading || tasksLoading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (tasksError) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error" sx={{ mt: 2 }}>
          Error loading tasks: {tasksError instanceof Error ? tasksError.message : 'Unknown error'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Button onClick={() => navigate('/projects')} sx={{ mb: 2 }}>
          ← Back to Projects
        </Button>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            {project?.name || 'Project'}
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenModal()}
            disabled={createTaskMutation.isPending}
          >
            New Task
          </Button>
        </Box>
        {project?.description && (
          <Typography color="textSecondary" sx={{ mt: 1 }}>
            {project.description}
          </Typography>
        )}
      </Box>

      {/* Status Filter Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={filterStatus} onChange={(_, value) => setFilterStatus(value)}>
          <Tab label={`All (${tasks?.length || 0})`} value="all" />
          <Tab
            label={`To Do (${tasks?.filter((t) => t.status === 'todo').length || 0})`}
            value="todo"
          />
          <Tab
            label={`In Progress (${tasks?.filter((t) => t.status === 'in_progress').length || 0})`}
            value="in_progress"
          />
          <Tab
            label={`Done (${tasks?.filter((t) => t.status === 'done').length || 0})`}
            value="done"
          />
        </Tabs>
      </Box>

      {/* Tasks List */}
      {!filteredTasks || filteredTasks.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="textSecondary" sx={{ mb: 2 }}>
            {filterStatus === 'all'
              ? 'No tasks yet. Create one to get started!'
              : `No tasks in this status. Create one or change the filter.`}
          </Typography>
          {filterStatus === 'all' && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenModal()}
              disabled={createTaskMutation.isPending}
            >
              Create First Task
            </Button>
          )}
        </Card>
      ) : (
        <Box>
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleOpenModal}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </Box>
      )}

      <TaskModal
        open={modalOpen}
        task={editingTask}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
        isLoading={createTaskMutation.isPending || updateTaskMutation.isPending}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.type}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};
