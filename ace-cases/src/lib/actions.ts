"use server";

import { caseColor, CaseFinish, CaseMaterial } from "@/generated/prisma";
import { prisma } from "./prisma";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
export type SaveConfigArgs = {
  color: caseColor;
  finish: CaseFinish;
  model: string;
  material: CaseMaterial;
  configId: string;
  croppedImageUrl: string;
  croppedImagePublicId: string;
};
export async function saveConfig({
  color,
  finish,
  model,
  material,
  configId,
  croppedImageUrl,
  croppedImagePublicId,
}: SaveConfigArgs) {
  try {
    const { getUser } = getKindeServerSession();
    const user = await getUser();
    if (!user) {
      throw new Error("Unauthorized");
    }
    const { id } = user;
    //  when user saves design we link user to that design so that we can cart that
    const response = await prisma.configuration.update({
      where: {
        id: configId,
      },
      data: {
        color,
        finish,
        model,
        userId: id,
        material,
        croppedImagePublicId,
        croppedImageurl: croppedImageUrl,
      },
    });
    console.log(response);
  } catch (error) {
    console.error(error);
    throw new Error("Save failed");
  }
}
