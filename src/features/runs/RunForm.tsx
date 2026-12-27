import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import type { RunDto, RunRequest } from "../../services/run-api/index.ts";

// Same rules as RunRequest in the backend.
const runSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Enter a title")
    .max(150, "Use 150 characters or fewer"),
  startTime: yup.string().required("Enter a date and time"),
  location: yup
    .string()
    .trim()
    .required("Enter a location")
    .max(255, "Use 255 characters or fewer"),
  distanceKm: yup
    .number()
    // An empty input is not a number, so it also ends up here.
    .typeError("Enter a distance")
    .required("Enter a distance")
    .positive("Enter a distance greater than 0")
    .max(999.99, "Enter 999.99 km or less")
    .test(
      "max-2-decimals",
      "Use at most 2 decimals",
      (value) => Number(value.toFixed(2)) === value,
    ),
  maxParticipants: yup
    .number()
    .typeError("Enter a number of participants")
    .required("Enter a number of participants")
    .integer("Enter a whole number")
    .min(1, "Allow at least 1 participant"),
});

type RunFormValues = yup.InferType<typeof runSchema>;

/** ISO date in UTC -> value of a datetime-local input, in the user's time zone. */
function toDateTimeInputValue(isoDate: string): string {
  const date = new Date(isoDate);
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}

interface RunFormProps {
  /** Run to edit. Leave it out to create a new one. */
  run?: RunDto;
  /** Must reject when saving fails, so that the form can show the error. */
  onSubmit: (runRequest: RunRequest) => Promise<void>;
  onCancel: () => void;
}

export function RunForm({ run, onSubmit, onCancel }: RunFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RunFormValues>({
    resolver: yupResolver(runSchema),
    defaultValues: run && {
      title: run.title,
      startTime: toDateTimeInputValue(run.startTime),
      location: run.location,
      distanceKm: run.distanceKm,
      maxParticipants: run.maxParticipants,
    },
  });

  const submit = async (values: RunFormValues) => {
    try {
      await onSubmit({
        ...values,
        startTime: new Date(values.startTime).toISOString(),
      });
    } catch {
      setError("root", {
        message: "The run could not be saved. Check your data and try again.",
      });
    }
  };

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit(submit)}
      spacing={2}
      sx={{ pt: 1 }}
    >
      {errors.root && <Alert severity="error">{errors.root.message}</Alert>}

      <TextField
        label="Title"
        autoFocus
        error={Boolean(errors.title)}
        helperText={errors.title?.message}
        {...register("title")}
      />
      <TextField
        label="Date and time"
        type="datetime-local"
        slotProps={{ inputLabel: { shrink: true } }}
        error={Boolean(errors.startTime)}
        helperText={errors.startTime?.message}
        {...register("startTime")}
      />
      <TextField
        label="Location"
        error={Boolean(errors.location)}
        helperText={errors.location?.message}
        {...register("location")}
      />
      <TextField
        label="Distance (km)"
        type="number"
        slotProps={{ htmlInput: { min: 0, step: 0.01 } }}
        error={Boolean(errors.distanceKm)}
        helperText={errors.distanceKm?.message}
        {...register("distanceKm")}
      />
      <TextField
        label="Maximum participants"
        type="number"
        slotProps={{ htmlInput: { min: 1, step: 1 } }}
        error={Boolean(errors.maxParticipants)}
        helperText={errors.maxParticipants?.message}
        {...register("maxParticipants")}
      />

      <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
        <Button onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" loading={isSubmitting}>
          {run ? "Save changes" : "Create run"}
        </Button>
      </Stack>
    </Stack>
  );
}
