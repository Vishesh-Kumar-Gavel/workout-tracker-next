export function getDurationMs(startTime: string, endTime: string): number {
  const start = Date.parse(startTime);
  const end = Date.parse(endTime);

  if (Number.isNaN(start) || Number.isNaN(end)) {
    throw new Error("Invalid ISO timestamp");
  }

  return end - start;
}

export function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const millis = Math.max(0, ms % 1000);

  return hours > 0
    ? `${hours}h ${minutes}m ${seconds}.${String(millis).padStart(3, "0")}s`
    : `${minutes}m ${seconds}.${String(millis).padStart(3, "0")}s`;
}

export default function Duration({startInstant, endInstant}:{startInstant:string,endInstant:string}) {
    const duration = getDurationMs(startInstant,endInstant);
    return <div>Duration : {formatDuration(duration)}</div>
}