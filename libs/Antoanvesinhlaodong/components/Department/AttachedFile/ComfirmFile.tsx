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
  // const searchParams = useSearchParams();
  // const id = searchParams.get("id");

  // useEffect(() => {
  //   const fetchFile = async () => {
  //     if (id) {
  //       const departmentModel: DepartmentModel | null =
  //         await DepartmentService.getById(id);

  //       file[0] = (departmentModel?.files ?? [])[0] || undefined;
  //       file[1] = (departmentModel?.files ?? [])[1] || undefined;

  //       console.log(file);
  //     }
  //   };

  //   fetchFile();
  // }, [id]);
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
  //   const downloadFile = async (fileUrl: string, fileName: string) => {
  //     try {
  //       // Lỗi  fetch
  //       const response = await fetch(fileUrl);

  //       if (!response.ok) {
  //         throw new Error("File không tồn tại hoặc không thể truy cập.");
  //       }

  //       // Tạo blob từ response
  //       const blob = await response.blob();
  //       const url = window.URL.createObjectURL(blob);

  //       // Tạo thẻ a để tải file
  //       const a = document.createElement("a");
  //       a.href = url;
  //       a.download = fileName;
  //       document.body.appendChild(a);
  //       a.click();
  //       document.body.removeChild(a);

  //       // Thu hồi blob URL
  //       window.URL.revokeObjectURL(url);

  //       alert("Tải file thành công!");
  //     } catch (error) {
  //       alert("Lỗi khi tải file: " + (error as Error).message);
  //     }
  //   };

  console.log("comfirm file");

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
        {file.map((item: FileModel, index: number) => (
          <TableRow key={index}>
            <TableCell>
              {index == 0 ? "Giấy phép kinh doanh" : "Giấy tờ khác"}
            </TableCell>
            <TableCell>{item.name}</TableCell>

            <TableCell>
              <IconButton
                onClick={() => {
                  handleViewFile(item.url || "");
                }}
              >
                <Visibility fontSize="small" />
              </IconButton>

              {/* <IconButton onClick={() => downloadFile(item.url, item.file)}>
                <FileUpload fontSize="small" />
              </IconButton>

              <IconButton
                onClick={() => {
                  handleDeleteFile(index);
                }}
              >
                <Delete fontSize="small" />
              </IconButton> */}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default Confirmfile;
