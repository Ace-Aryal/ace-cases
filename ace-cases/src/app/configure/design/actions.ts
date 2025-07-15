"use server";

import { caseColor, CaseFinish, CaseMaterial } from "@/generated/prisma";
import { prisma } from "../../../lib/prisma";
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
    const { id, email, username } = user;
    //  when user saves design we link user to that design so that we can cart that
    const configResponse = await prisma.configuration.update({
      where: {
        id: configId,
      },
      data: {
        color,
        finish,
        model,
        material,
        croppedImagePublicId,
        croppedImageurl: croppedImageUrl,
      },
    });
    if (!configResponse.id) {
      throw new Error("Save failed");
    }
    const userModelExists = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    if (!userModelExists?.id) {
      // does not exist till now
      await prisma.user.create({
        data: {
          username: username ?? "no_username",
          id,
          email: email ?? "no_email",
        },
      });
    }
  } catch (error) {
    console.error(error);
    throw new Error("Save failed");
  }
}
