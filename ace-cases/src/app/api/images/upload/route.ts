import { prisma } from "@/lib/prisma";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req: NextRequest) {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }
  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "File too large" }, { status: 400 });
  }
  const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
  if (!validTypes.includes(file.type)) {
    return NextResponse.json(
      { error: "Unsupported file type" },
      { status: 400 }
    );
  }

  try {
    // convert to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // upload to Cloudinary
    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "acecases" }, (error, result) => {
          if (error || !result) return reject(error || new Error("No result"));
          resolve(result);
        })
        .end(buffer);
    });
    // upload order to databse with this image url
    console.log(result, "image response");
    const dbresponse = await prisma.configuration.create({
      data: {
        height: result.height,
        width: result.width,
        originalImageUrl: result.url,
        id: result.public_id,
      },
    });
    if (!dbresponse) {
      return NextResponse.json(
        { error: "Database query failed" },
        { status: 500 }
      );
    }
    return NextResponse.json({ publicId: result.public_id });
  } catch (error: unknown) {
    console.error(error, "err");
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal sever error",
      },
      { status: 500 }
    );
  }
}
