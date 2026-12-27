export interface RunRequest {
  title: string;
  startTime: string;
  location: string;
  distanceKm: number;
  maxParticipants: number;
}

export interface RunDto extends RunRequest {
  id: string;
}
