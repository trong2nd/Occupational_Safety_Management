import React from "react";
import {
  IconButton,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  // Button,
} from "@mui/material";
import { Visibility } from "@mui/icons-material";
import { FileModel } from "@libs/shared/core/models/file/file.model";

interface ConfirmfileProps {
  file: FileModel[];
}

const Confirmfile: React.FC<ConfirmfileProps> = ({ file }) => {
  const handleViewFile = (fileUrl: string) => {
    if (fileUrl) {
      window.open(fileUrl, "_blank"); // Mở URL trong tab/cửa sổ mới
    } else {
      alert("Không có đường dẫn file để xem.");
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
        {file.map((item: FileModel, index: number) => {
          if (item?.name == null) return null;

          return (
            <TableRow key={index}>
              <TableCell>
                {index == 0 ? "Giấy phép kinh doanh" : "Giấy tờ khác"}
              </TableCell>
              <TableCell>{item?.name}</TableCell>

              <TableCell>
                <IconButton
                  onClick={() => {
                    handleViewFile(item?.url || "");
                  }}
                >
                  <Visibility fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default Confirmfile;
