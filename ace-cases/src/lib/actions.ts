"use server";

import { caseColor, CaseFinish, CaseMaterial } from "@/generated/prisma";
import { prisma } from "./prisma";
export type SaveConfigArgs = {
  color: caseColor;
  finish: CaseFinish;
  model: string;
  material: CaseMaterial;
  configId: string;
  croppedImageUrl: string;
};
export async function saveConfig({
  color,
  finish,
  model,
  material,
  configId,
  croppedImageUrl,
}: SaveConfigArgs) {
  try {
    const response = await prisma.configuration.update({
      where: {
        id: configId,
      },
      data: {
        color,
        finish,
        model,
        material,
        croppedImageurl: croppedImageUrl,
      },
    });
    console.log(response);
  } catch (error) {
    console.error(error);
    throw new Error("Save failed");
  }
}
