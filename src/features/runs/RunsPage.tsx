import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  useCreateRunMutation,
  useDeleteRunMutation,
  useGetRunsQuery,
  useUpdateRunMutation,
} from "../../services/run-api.ts";
import type { RunDto, RunRequest } from "../../services/run.types.ts";
import { RunForm } from "./RunForm.tsx";
import { RunCounter } from "./RunCounter.tsx";
import { Grid } from "@mui/material";

const dateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

// `run` is kept when a dialog closes, so its content does not change during
// the closing animation.
interface DialogState {
  open: boolean;
  run?: RunDto;
}

export function RunsPage() {
  const {
    data: runs,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetRunsQuery();
  const [createRun] = useCreateRunMutation();
  const [updateRun] = useUpdateRunMutation();
  const [deleteRun, deleteState] = useDeleteRunMutation();

  const [formDialog, setFormDialog] = useState<DialogState>({ open: false });
  const [deleteDialog, setDeleteDialog] = useState<DialogState>({
    open: false,
  });

  const closeFormDialog = () =>
    setFormDialog((current) => ({ ...current, open: false }));
  const closeDeleteDialog = () =>
    setDeleteDialog((current) => ({ ...current, open: false }));

  // No refetch() after a change: the mutations invalidate the "Run" tags, so
  // RTK Query reloads the list by itself.
  const handleSave = async (runRequest: RunRequest) => {
    if (formDialog.run) {
      await updateRun({ id: formDialog.run.id, runRequest }).unwrap();
    } else {
      await createRun({ runRequest }).unwrap();
    }
    closeFormDialog();
  };

  const handleDelete = async () => {
    if (!deleteDialog.run) return;

    const { error } = await deleteRun({ id: deleteDialog.run.id });
    // On failure the dialog stays open and shows deleteState.isError.
    if (error) return;

    closeDeleteDialog();
  };

  const openDeleteDialog = (run: RunDto) => {
    deleteState.reset();
    setDeleteDialog({ open: true, run });
  };

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
            Running Club
          </Typography>
          <Button onClick={() => refetch()} loading={isFetching}>
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setFormDialog({ open: true })}
          >
            New run
          </Button>
        </Stack>

        {isError && (
          <Alert severity="error">
            The runs could not be loaded. Check that the backend is running,
            then select Refresh.
          </Alert>
        )}

        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress aria-label="Loading runs" />
          </Box>
        )}

        {runs?.length === 0 && (
          <Typography sx={{ color: "text.secondary" }}>
            No runs yet. Select New run to plan the first one.
          </Typography>
        )}

        {runs && runs.length > 0 && (
          <Paper variant="outlined">
            <List disablePadding>
              {runs.map((run, index) => (
                <ListItem key={run.id} divider={index < runs.length - 1}>
                  <ListItemText
                    primary={run.title}
                    secondary={
                      <>
                        {dateFormat.format(new Date(run.startTime))}
                        <br />
                        {run.location}
                        <br />
                        {run.distanceKm} km, {run.maxParticipants} participants
                        max
                      </>
                    }
                    sx={{ overflowWrap: "anywhere" }}
                  />
                  <IconButton
                    aria-label={`Edit ${run.title}`}
                    onClick={() => setFormDialog({ open: true, run })}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    aria-label={`Delete ${run.title}`}
                    onClick={() => openDeleteDialog(run)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        )}
      </Stack>
      <Grid container sx={{ mt: 3 }}>
        <RunCounter />
      </Grid>

      <Dialog
        open={formDialog.open}
        onClose={closeFormDialog}
        fullWidth
        maxWidth="sm"
        aria-labelledby="run-form-title"
      >
        <DialogTitle id="run-form-title">
          {formDialog.run ? "Edit run" : "New run"}
        </DialogTitle>
        <DialogContent>
          <RunForm
            key={formDialog.run?.id ?? "new"}
            run={formDialog.run}
            onSubmit={handleSave}
            onCancel={closeFormDialog}
          />
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteDialog.open}
        onClose={closeDeleteDialog}
        aria-labelledby="delete-run-title"
      >
        <DialogTitle id="delete-run-title">Delete this run?</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            {deleteState.isError && (
              <Alert severity="error">
                The run could not be deleted. Try again.
              </Alert>
            )}
            <Typography sx={{ overflowWrap: "anywhere" }}>
              {deleteDialog.run?.title} will be permanently deleted.
            </Typography>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDeleteDialog}>Cancel</Button>
          <Button
            color="error"
            loading={deleteState.isLoading}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
