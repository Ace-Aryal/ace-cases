"use client";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Image, Loader2, MousePointerSquareDashed } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import Dropzone, { FileRejection } from "react-dropzone";
import { toast } from "sonner";
function UploadPage() {
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [uploadProgress, setUploadProgress] = useState<number>(
    Math.random() * 40
  );
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();
  const onDropRejected = (files: FileRejection[]) => {
    const file = files[0];
    toast.error("Please select valid file format and image less than 5 MB");
  };
  // main function to upload file
  const onDropAccepted = async (files: File[]) => {
    setIsDragOver(false);
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", files[0]); // "file" should match your API field

    try {
      const response = await fetch("/api/images/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        return toast.error(
          response.status === 401
            ? "Unauthorized, please log in first"
            : "Failed to upload image retry"
        );
      }
      setUploadProgress(100);
      const data: { publicId: string } = await response.json();
      toast.success("Upload sucessful, customize your design now");
      startTransition(() => {
        void router.push(`/configure/design?publicId=${data.publicId}`);
      });
    } catch (error: unknown) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : typeof error === "string"
          ? error
          : "Sorry, couldn't upload image"
      );
    } finally {
      setIsUploading(false);
    }
  };

  const [isPending, startTransition] = useTransition();

  async function fetchData() {
    try {
      const response = await fetch("/api/cleanup");
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div
      className={cn(
        `relative ring-1 ring-inset h-full flex-1 my-16 w-full rounded-xl bg-gray-900/5 ring-gray-900/10 
        lg:rounded-2xl flex justify-center flex-col items-center`,
        {
          "ring-gray-900/25 bg-blue-900/10": isDragOver,
        }
      )}
    >
      <div className="flex flex-1 relative flex-col min-h-80 items-center justify-center w-full">
        <Dropzone
          onDropRejected={onDropRejected}
          onDropAccepted={onDropAccepted}
          multiple={false}
          maxSize={5 * 1024 * 1024}
          accept={{
            "image/png": [".png"],
            "image/jpg": [".jpg"],
            "image/jpeg": [".jpeg"],
            "image/webp": [".webp"],
          }}
          onDragEnter={() => setIsDragOver(true)}
          onDragLeave={() => setIsDragOver(false)}
        >
          {({ getRootProps, getInputProps }) => (
            // gives all the attributes required for dropzone to fn
            <div
              className="h-full w-full flex-1 flex flex-col items-center justify-center"
              {...getRootProps()}
            >
              <input {...getInputProps()} />
              {/* input is not shown in the page : type file */}
              {isDragOver ? (
                <MousePointerSquareDashed className="h-6 w-6 text-zinc-500 mb-2" />
              ) : isUploading || isPending ? (
                <Loader2 className="h-6 w-6 text-zinc-500 mb-2 animate-spin" />
              ) : (
                <Image
                  className="
               h-6 w-6 text-zinc-500 mb-2 "
                />
              )}
              <div className="flex flex-col justify-center mb-2 text-sm text-zinc-700">
                {isUploading ? (
                  <div className="flex flex-col items-center">
                    <p>Uploading...</p>
                    <Progress
                      value={uploadProgress}
                      className="mt-2 w-40 h-2 bg-gray-300"
                    />
                  </div>
                ) : isPending ? (
                  <div className="flex flex-col items-center">
                    <p>Redirecting , please wait..</p>
                  </div>
                ) : isDragOver ? (
                  <p>
                    {" "}
                    <span className="font-semibold">Drop file</span>
                    to upload
                  </p>
                ) : (
                  <p>
                    {" "}
                    <span className="font-semibold">Click to upload</span> or
                    drag the images
                  </p>
                )}
              </div>
              {isPending || isUploading ? null : (
                <p className="text-xs text-zinc-500"> PNG, JPG, WEBP</p>
              )}
            </div>
          )}
        </Dropzone>
      </div>
    </div>
  );
}

export default UploadPage;
