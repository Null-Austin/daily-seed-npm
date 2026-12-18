export type DateMode = "local" | "global" | "forced";

export interface TimeCache {
  date: Date | null;
  cachedAt: number | null;
}

export interface TimeAPIResponse {
  datetime?: string;
  dateTime?: string;
  timezone?: string;
  utc_offset?: string;
}

export let forcedDate: Date | null;

export function setForcedDate(date: Date | null): void;
export function hashString(str: string): Promise<string>;
export function getDate(global?: boolean): Promise<string | Date>;