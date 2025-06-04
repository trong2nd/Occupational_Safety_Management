import React, { useEffect } from "react";
import {
  IconButton,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  // Button,
} from "@mui/material";
import { Visibility, Delete } from "@mui/icons-material";
import PublishIcon from "@mui/icons-material/Publish";
import { FileModel } from "@libs/shared/core/models/file/file.model";
import { useSearchParams } from "next/navigation";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";

interface AttachedFileProps {
  attachedFiles: FileModel[] | null;
  setAttachedFiles: React.Dispatch<React.SetStateAction<FileModel[]>>;
}

const AttachedFile: React.FC<AttachedFileProps> = ({
  // attachedFiles,
  setAttachedFiles,
}) => {
  const [fileGPKD, setFileGPKD] = React.useState<FileModel | null>(null);
  const [fileGiayTo, setFileGiayTo] = React.useState<FileModel | null>(null);

  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const pageType = searchParams.get("view"); // kiểm tra xem "view" có trong URL không
  const isView = pageType !== null;

  // 2. Hàm xử lý khi file được chọn
  // const handleFileChangeGPKD = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const input = event.target as HTMLInputElement;

  //   const files = input.files ? Array.from(input.files) : [];

  //   if (files.length > 0) {
  //     const newFiles = files.map((file) => ({
  //       name: (file as File).name.split(".").slice(0, -1).join("."),
  //       file: (file as File).name,
  //       url: URL.createObjectURL(file),
  //     }));

  //     setFileGPKD(newFiles[0]);

  //     input.value = ""; // Clear the input value properly
  //   }
  // };

  // const handleFileChangeGiayTo = (
  //   event: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   const input = event.target as HTMLInputElement;

  //   const files = input.files ? Array.from(input.files) : [];

  //   if (files.length > 0) {
  //     const newFiles = files.map((file) => ({
  //       name: (file as File).name.split(".").slice(0, -1).join("."),
  //       file: (file as File).name,
  //       url: URL.createObjectURL(file),
  //     }));

  //     setFileGiayTo(newFiles[0]);

  //     input.value = ""; // Clear the input value properly
  //   }
  // };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<FileModel | null>>
  ) => {
    const input = event.target;

    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    const fileModel = new FileModel(file.name, URL.createObjectURL(file));

    try {
      const uploaded = await DepartmentService.uploadFile(fileModel);

      setFile(new FileModel(uploaded.name, uploaded.url));
      setAttachedFiles((prevFiles) => [
        ...(prevFiles ?? []),
        new FileModel(uploaded.name, uploaded.url),
      ]);
    } catch (error) {
      console.error("Upload failed:", error);
      setFile(null);
    } finally {
      input.value = ""; // để user có thể chọn lại file cũ
    }
  };

  // 3. Hàm xử lý file đẻ xóa
  const handleDeleteFileGPKD = () => {
    setFileGPKD(null);
    setAttachedFiles((prev) => {
      const updated = [...(prev ?? [])];
      updated[0] = null as unknown as FileModel;
      return updated;
    });
  };

  const handleDeleteFileGiayto = () => {
    setFileGiayTo(null);

    setAttachedFiles((prev) => {
      const updated = [...(prev ?? [])];
      updated[1] = null as unknown as FileModel;
      return updated;
    });
  };

  // 4. Hàm xem file
  const handleViewFile = (fileUrl: string) => {
    if (fileUrl) {
      window.open(fileUrl, "_blank"); // Mở URL trong tab/cửa sổ mới
    } else {
      alert("Không có đường dẫn file để xem.");
    }
  };

  // 1. useEffect chạy khi có `id`, để fetch files từ API
  useEffect(() => {
    const fetchFile = async () => {
      if (id) {
        const departmentModel: DepartmentModel | null =
          await DepartmentService.getById(id);

        setFileGPKD((departmentModel?.files ?? [])[0] || undefined);
        setFileGiayTo((departmentModel?.files ?? [])[1] || undefined);
      }
    };

    fetchFile();
  }, [id]);

  // 2. useEffect chạy khi không có `id` (tạo mới), theo dõi fileGPKD và fileGiayTo
  useEffect(() => {
    if (!id) {
      const filesToAttach = [fileGPKD, fileGiayTo].filter(
        (f): f is FileModel => f != null
      );
      setAttachedFiles(filesToAttach);
    }
  }, [fileGPKD, fileGiayTo, id]); // vẫn cần thêm `id` để không chạy sai khi `id` thay đổi từ undefined → có giá trị

  return (
    <Table size="small" sx={{ borderRadius: "8px" }}>
      <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
        <TableRow>
          <TableCell>Tên file</TableCell>
          <TableCell>Thông tin file</TableCell>
          <TableCell>Thao tác</TableCell>
        </TableRow>
      </TableHead>

      {/* Giấy phép kinh doanh */}
      <TableBody>
        <TableRow>
          <TableCell>Giấy phép kinh doanh</TableCell>
          <TableCell>
            {fileGPKD?.name ? fileGPKD.name : "Chưa có file"}
          </TableCell>

          <TableCell>
            <IconButton
              // disabled={isView}
              onClick={() => {
                handleViewFile(fileGPKD?.url || "");
              }}
            >
              <Visibility fontSize="small" />
            </IconButton>

            <IconButton disabled={isView} component="label">
              <PublishIcon fontSize="small" />
              <input
                type="file"
                multiple
                hidden
                onChange={(e) => handleFileChange(e, setFileGPKD)}
              />
            </IconButton>

            <IconButton
              disabled={isView}
              onClick={() => {
                handleDeleteFileGPKD();
              }}
            >
              <Delete fontSize="small" />
            </IconButton>
          </TableCell>
        </TableRow>

        {/* Giấy tờ khác */}
        <TableRow>
          <TableCell>Giấy tờ khác</TableCell>
          <TableCell
            sx={{
              wordBreak: "break-word",
              maxWidth: "300px",
              whiteSpace: "normal",
            }}
          >
            {fileGiayTo?.name ? fileGiayTo.name : "Chưa có file"}{" "}
          </TableCell>

          <TableCell>
            <IconButton
              // disabled={isView}
              onClick={() => {
                handleViewFile(fileGiayTo?.url || "");
                console.log(fileGiayTo?.url);
              }}
            >
              <Visibility fontSize="small" />
            </IconButton>

            <IconButton disabled={isView} component="label">
              <PublishIcon fontSize="small" />
              <input
                type="file"
                hidden
                onChange={(event) => {
                  handleFileChange(event, setFileGiayTo);
                }}
              />
            </IconButton>

            <IconButton
              disabled={isView}
              onClick={() => {
                handleDeleteFileGiayto();
              }}
            >
              <Delete fontSize="small" />
            </IconButton>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default AttachedFile;
