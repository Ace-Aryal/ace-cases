import { z } from "zod";

export const localLevelsSchema = z.object({
  label: z.string().min(2, "Local level is required"),
  value: z.string().min(2, "Local level is required"),
});
export type LocalLevelsSchema = z.infer<typeof localLevelsSchema>;

export const citySchema = z.object({
  label: z.string().min(2, "City is required"),
  value: z.string().min(2, "City is required"),
  deliveryCharge: z.number().min(0, "Delivery charge can't be in negative"),
  localLevels: z.array(localLevelsSchema),
});
export type CitySchema = z.infer<typeof citySchema>;
export const provinceSchema = z.object({
  label: z.string().min(2, "Province is required"),
  value: z.string().min(2, "Province is required"),
  cities: z.array(citySchema),
});
export type ProvinceSchema = z.infer<typeof provinceSchema>;
