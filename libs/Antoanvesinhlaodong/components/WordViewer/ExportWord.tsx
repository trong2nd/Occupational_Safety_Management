"use client";
import { Button } from "@mui/material";
import { saveAs } from "file-saver";

export default function ExportWord({ htmlContent }: { htmlContent: string }) {
  const handleDownload = async () => {
    const htmlDocx = await import("html-docx-js");
    const blob = htmlDocx.default.asBlob(htmlContent);
    if (blob instanceof Blob) {
      saveAs(blob, "bao-cao-ATVSLD.docx");
    } else {
      const blobBuffer = new Blob([new Uint8Array(blob)], {
        type: "application/msword",
      });
      saveAs(blobBuffer, "bao-cao-ATVSLD.docx");
    }
  };

  return <Button onClick={handleDownload}>Tải xuống Word</Button>;
}
