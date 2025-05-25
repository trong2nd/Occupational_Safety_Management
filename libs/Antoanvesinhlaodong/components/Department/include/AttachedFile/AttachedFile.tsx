import React, { useState } from "react";
import {
  IconButton,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";
import { Visibility, Delete, FileUpload } from "@mui/icons-material";

const AttachedFile = () => {
  type attachedFile = {
    name: string;
    file: string;
    url: string;
  };

  // 1. State để quản lý danh sách các file đính kèm
  const [attachedFiles, setAttachedFiles] = useState<attachedFile[]>([
    {
      name: "Giấy phép kinh doanh",
      file: "GPKD.pdf",
      url: "https://bucket-learn-learn.s3.ap-southeast-1.amazonaws.com/H%E1%BB%A3p+%C4%91%E1%BB%93ng+lao+%C4%91%E1%BB%99ng+-+Th%E1%BB%B1c+t%E1%BA%ADp+sinh.docx",
    },
    {
      name: "Giấy tờ khác",
      file: "GTK1.pdf",
      url: "https://bucket-learn-learn.s3.ap-southeast-1.amazonaws.com/H%E1%BB%A3p+%C4%91%E1%BB%93ng+lao+%C4%91%E1%BB%99ng+-+Th%E1%BB%B1c+t%E1%BA%ADp+sinh.docx",
    },
  ]);

  // 2. Hàm xử lý khi file được chọn
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target as HTMLInputElement;

    const files = input.files ? Array.from(input.files) : [];

    if (files.length > 0) {
      const newFiles = files.map((file) => ({
        name: (file as File).name.split(".").slice(0, -1).join("."),
        file: (file as File).name,
        url: URL.createObjectURL(file),
      }));

      setAttachedFiles((prevFiles) => [...prevFiles, ...newFiles]);

      input.value = ""; // Clear the input value properly
    }
  };

  // 3. Hàm xử lý file đẻ xóa
  const handleDeleteFile = (indexToRemove: number) => {
    setAttachedFiles((prevFiles) =>
      prevFiles.filter((_, index) => index !== indexToRemove)
    );
  };

  // 4. Hàm xem file
  const handleViewFile = (fileUrl: string) => {
    if (fileUrl) {
      window.open(fileUrl, "_blank"); // Mở URL trong tab/cửa sổ mới
    } else {
      alert("Không có đường dẫn file để xem.");
    }
  };

  // 5. Hàm tải fileconst
  // const downloadFile = (fileUrl: string, fileName: string) => {
  //   const a = document.createElement("a");
  //   a.href = fileUrl;
  //   a.download = fileName;
  //   document.body.appendChild(a);
  //   a.click();
  //   document.body.removeChild(a);
  // };
  const downloadFile = async (fileUrl: string, fileName: string) => {
    try {
      // Lỗi  fetch
      const response = await fetch(fileUrl);

      if (!response.ok) {
        throw new Error("File không tồn tại hoặc không thể truy cập.");
      }

      // Tạo blob từ response
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Tạo thẻ a để tải file
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      // Thu hồi blob URL
      window.URL.revokeObjectURL(url);

      alert("Tải file thành công!");
    } catch (error) {
      alert("Lỗi khi tải file: " + (error as Error).message);
    }
  };

  return (
    <Table size="small" sx={{ borderRadius: "8px" }}>
      <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
        <TableRow>
          <TableCell>Tên file</TableCell>
          <TableCell>Thông tin file</TableCell>
          <TableCell>Thao tác</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {attachedFiles.map((item, index) => (
          <TableRow key={index}>
            <TableCell>{item.name}</TableCell>
            <TableCell>{item.file}</TableCell>

            <TableCell>
              <IconButton
                onClick={() => {
                  handleViewFile(item.url || "");
                }}
              >
                <Visibility fontSize="small" />
              </IconButton>

              <IconButton onClick={() => downloadFile(item.url, item.file)}>
                <FileUpload fontSize="small" />
              </IconButton>

              <IconButton
                onClick={() => {
                  handleDeleteFile(index);
                }}
              >
                <Delete fontSize="small" />
              </IconButton>
            </TableCell>
          </TableRow>
        ))}

        {/* Thêm file  */}
        <TableRow>
          <TableCell colSpan={3} sx={{ textAlign: "center", py: 2 }}>
            <Button
              variant="outlined"
              component="label" // Use 'label' to allow file input to be triggered
              startIcon={<FileUpload />}
              sx={{
                borderColor: "#bdbdbd",
                color: "#777",
                "&:hover": { borderColor: "#555", color: "#333" },
              }}
            >
              Thêm file đính kèm
              <input
                type="file"
                hidden /* Hide the default file input */
                multiple
                onChange={handleFileChange}
              />
            </Button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default AttachedFile;
