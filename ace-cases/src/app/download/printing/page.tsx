"use client";
import { Button } from "@/components/ui/button";
import { caseColor, CaseFinish, CaseMaterial } from "@/generated/prisma";
import { Download } from "lucide-react";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import React from "react";
import { PrintingPDFDocument } from "./pdf-page";
import dynamic from "next/dynamic";
const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);
const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

export type printingPdfData = {
  orderId: string;
  material: CaseMaterial;
  color: caseColor;
  model: string;
  finish: CaseFinish;
  originalImageUrl: string;
  croppedImageurl: string;
  email: string;
};
function DownloadPrintingData() {
  const searchParams = useSearchParams();
  const data = searchParams.get("id");
  if (!data) {
    notFound();
  }
  const decodedData: printingPdfData = JSON.parse(
    Buffer.from(data, "base64").toString()
  );
  console.log("decoded", decodedData);
  function handleDownload() {
    const element = document.getElementById("noteContainer") as HTMLDivElement;
  }
  return (
    <div className="w-full h-full flex flex-col items-center mb-8 space-y-4 py-4">
      <div className="w-full flex justify-center">
        <PDFViewer width="90%" height={500}>
          <PrintingPDFDocument decodedData={decodedData} />
        </PDFViewer>
      </div>
      <div className="border-t border-gray-200  w-full flex justify-center p-4">
        <PDFDownloadLink
          document={<PrintingPDFDocument decodedData={decodedData} />}
          fileName={`printing-${decodedData.orderId}.pdf`}
        >
          <Button
            className="flex gap-1.5 cursor-pointer"
            onClick={handleDownload}
          >
            <Download />
            Download
          </Button>
        </PDFDownloadLink>
      </div>
    </div>
  );
}

export default DownloadPrintingData;
