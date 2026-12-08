export const Intensity = {
  TENDER: 0,
  INTIMATE: 1,
  FIERY: 2,
} as const;

export type Intensity = typeof Intensity[keyof typeof Intensity];

export const Sex = {
  MALE: "m",
  FEMALE: "f",
} as const;

export type Sex = typeof Sex[keyof typeof Sex] | null;

export const FilterOption = {
  ALL: "ALL",
} as const;

export type FilterOption = typeof FilterOption[keyof typeof FilterOption];

export interface Assignment {
  sex: Sex;
  number: number;
  intensity: Intensity;
  minimumDuration: number | null;
  maximumDuration: number | null;
  description: string;
  hasImage: boolean;
  image?: string;
}
