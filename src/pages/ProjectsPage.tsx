// import React from 'react';
// import {
//   Container,
//   Box,
//   Button,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   CircularProgress,
//   Alert,
//   Snackbar,
// } from '@mui/material';
// import { Add as AddIcon } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { useProjects, useCreateProject } from '../hooks/useApi.js';

// export const ProjectsPage: React.FC = () => {
//   const navigate = useNavigate();
//   const { data: projects, isLoading, error } = useProjects();
//   const createProjectMutation = useCreateProject();
//   const [openSnackbar, setOpenSnackbar] = React.useState(false);

//   const handleProjectClick = (projectId: string) => {
//     navigate(`/projects/${projectId}`);
//   };

//   const handleCreateProject = async () => {
//     try {
//       await createProjectMutation.mutateAsync({
//         name: 'New Project',
//         description: 'Click to edit',
//       });
//       setOpenSnackbar(true);
//     } catch (err) {
//       console.error('Failed to create project:', err);
//     }
//   };

//   if (isLoading) {
//     return (
//       <Container maxWidth="lg">
//         <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
//           <CircularProgress />
//         </Box>
//       </Container>
//     );
//   }

//   if (error) {
//     return (
//       <Container maxWidth="lg">
//         <Alert severity="error" sx={{ mt: 2 }}>
//           Error loading projects: {error instanceof Error ? error.message : 'Unknown error'}
//         </Alert>
//       </Container>
//     );
//   }

//   return (
//     <Container maxWidth="lg">
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
//         <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
//           Projects
//         </Typography>
//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={handleCreateProject}
//           disabled={createProjectMutation.isPending}
//         >
//           New Project
//         </Button>
//       </Box>

//       {!projects || projects.length === 0 ? (
//         <Card sx={{ p: 4, textAlign: 'center' }}>
//           <Typography color="textSecondary" sx={{ mb: 2 }}>
//             No projects yet. Create one to get started!
//           </Typography>
//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             onClick={handleCreateProject}
//             disabled={createProjectMutation.isPending}
//           >
//             Create First Project
//           </Button>
//         </Card>
//       ) : (
//         <Grid container spacing={3}>
//           {projects.map((project) => (
//             <Grid item xs={12} sm={6} md={4} key={project.id}>
//               <Card
//                 onClick={() => handleProjectClick(project.id)}
//                 sx={{
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                   '&:hover': {
//                     boxShadow: 6,
//                     transform: 'translateY(-4px)',
//                   },
//               height: '100%',
//                 }}
//               >
//                 <CardContent>
//                   <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
//                     {project.name}
//                   </Typography>
//                   <Typography color="textSecondary" variant="body2">
//                     {project.description}
//                   </Typography>
//                   <Typography variant="caption" color="textSecondary" sx={{ mt: 2, display: 'block' }}>
//                     Created: {new Date(project.createdAt).toLocaleDateString()}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       )}

//       <Snackbar
//         open={openSnackbar}
//         autoHideDuration={3000}
//         onClose={() => setOpenSnackbar(false)}
//       >
//         <Alert onClose={() => setOpenSnackbar(false)} severity="success">
//           Project created successfully!
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

import React from 'react';
import {
  Container,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useProjects, useCreateProject } from '../hooks/useApi.js';

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: projects, isLoading, error } = useProjects();
  const createProjectMutation = useCreateProject();

  const [openSnackbar, setOpenSnackbar] = React.useState(false);

  // Dialog state
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [date, setDate] = React.useState('');

  const handleProjectClick = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  const handleOpenDialog = () => {
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setName('');
    setDescription('');
    setDate('');
  };

  const handleCreateProject = async () => {
    try {
      await createProjectMutation.mutateAsync({
        name,
        description,
      });

      handleCloseDialog();
      setOpenSnackbar(true);
    } catch (err) {
      console.error('Failed to create project:', err);
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error" sx={{ mt: 2 }}>
          Error loading projects: {error instanceof Error ? error.message : 'Unknown error'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Projects
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenDialog}
          disabled={createProjectMutation.isPending}
        >
          New Project
        </Button>
      </Box>

      {/* Empty State */}
      {!projects || projects.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="textSecondary" sx={{ mb: 2 }}>
            No projects yet. Create one to get started!
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenDialog}
          >
            Create First Project
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid item xs={12} sm={6} md={4} key={project.id}>
              <Card
                onClick={() => handleProjectClick(project.id)}
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: 6,
                    transform: 'translateY(-4px)',
                  },
                  height: '100%',
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {project.name}
                  </Typography>

                  <Typography color="textSecondary" variant="body2">
                    {project.description}
                  </Typography>

                  <Typography variant="caption" color="textSecondary" sx={{ mt: 2, display: 'block' }}>
                    Created: {new Date(project.createdAt).toLocaleDateString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Create Project Dialog */}
      <Dialog open={open} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>Create New Project</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mt: 2 }}
          />

          <TextField
            fullWidth
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            sx={{ mt: 2 }}
          />

          <TextField
            fullWidth
            type="date"
            label="Project Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mt: 2 }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>

          <Button
            onClick={handleCreateProject}
            variant="contained"
            disabled={!name}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Snackbar */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert onClose={() => setOpenSnackbar(false)} severity="success">
          Project created successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
};