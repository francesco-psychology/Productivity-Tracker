
export interface Tag {
  id: string;
  name: string;
  parentId: string | null;
  color: string;
}

export interface Session {
  id: string;
  startTime: number;
  endTime: number;
  durationSeconds: number;
  tagIds: string[];
  notes: string;
  productivityScore?: number;
}

export enum View {
  Timer = 'TIMER',
  History = 'HISTORY',
  Stats = 'STATS',
  Tags = 'TAGS'
}