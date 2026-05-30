export const collectedLogs: string[] = [];

export function log(message: string): void {
  const entry = `[${new Date().toISOString()}] ${message}`;
  collectedLogs.push(entry);
  console.log(entry);
}

export function clearLogs(): void {
  collectedLogs.length = 0;
}
