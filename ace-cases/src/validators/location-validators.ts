import { z } from "zod";

export const localLevelsSchema = z.object({
  label: z.string().min(1, "Local level is required"),
  value: z.string().min(1, "Local level is required"),
});
export type LocalLevelsSchema = z.infer<typeof localLevelsSchema>;

export const citySchema = z.object({
  label: z.string().min(1, "City is required"),
  value: z.string().min(1, "City is required"),
  localLevels: z.array(localLevelsSchema),
});
export type CitySchema = z.infer<typeof citySchema>;
export const provinceSchema = z.object({
  label: z.string().min(1, "Province is required"),
  value: z.string().min(1, "Province is required"),
  citys: z.array(citySchema),
});
export type ProvinceSchema = z.infer<typeof provinceSchema>;
