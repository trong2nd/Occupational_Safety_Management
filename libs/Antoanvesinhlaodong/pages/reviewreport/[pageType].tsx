"use client";

import {
  boxHeaderSxIn,
  boxHeaderSxOut,
  typographyHeaderSx,
} from "@libs/Antoanvesinhlaodong/components/User/Header/Header";
import { Box, Button, IconButton, Tooltip, Typography } from "@mui/material";
import { useParams, useRouter, useSearchParams } from "next/navigation";

import React, { useEffect, useState } from "react";
import { buttonNewSaveSx } from "../report/[pageType]";
import { IoMdClose } from "react-icons/io";
import NotificationDialog from "@libs/Antoanvesinhlaodong/components/Dialog/NotificationDialog";
import { NotificationDialogProps } from "@libs/Antoanvesinhlaodong/components/Dialog/NotificationDialog";
import { BaoCaoATVSLD } from "@libs/Antoanvesinhlaodong/components/WordViewer/BaocaoATVSLD";
import { ReportDetailModel } from "@libs/shared/core/models/mock/report/report-detail.model";
import ReportService from "@libs/Antoanvesinhlaodong/services/ReportService";

const ReviewDetail = () => {
  const pageType = useParams();

  const query = useSearchParams();

  const router = useRouter();

  const isView = pageType?.pageType === "view";

  const [reportData, setReportData] = useState<ReportDetailModel>(
    new ReportDetailModel()
  );

  const [open, setOpen] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(true);

  const [error, setError] = useState<string | null>(null);

  const [notiProps, setNotiProps] = useState<NotificationDialogProps>({
    open: open,
    onClose: () => {},
    type: "success",
    caseType: "Create_Success",
    message: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      if (query.get("id")) {
        const reportId = query.get("id");
        if (reportId) {
          try {
            // console.log("reportId", reportId);
            const response = await ReportService.getDetail(reportId);
            if (response && response.detail) {
              const reportModel = ReportDetailModel.fromDto_Test(
                response.detail
              );
              setReportData(reportModel);
              localStorage.setItem(
                "reportData",
                JSON.stringify(reportModel.toPlainObject())
              );
            } else {
              setError("Không thể tải dữ liệu báo cáo");
            }
          } catch (err) {
            console.error("Lỗi khi lấy báo cáo:", err);
            setError("Lỗi khi tải dữ liệu báo cáo");
          } finally {
            setLoading(false);
          }
        }
      }
    };

    fetchData();
  }, [query]);

  const handleDownload = async () => {
    const response = await ReportService.export(query.get("id") as string);

    setNotiProps({
      open: true,
      onClose: () => {
        setOpen(false);
      },
      type: Boolean(response) ? "success" : "error",
      caseType: Boolean(response) ? "Create_Success" : "Fail",
      message: Boolean(response)
        ? "Đã tải file word thành công."
        : "Đã tải file word thất bại.",
    });

    setTimeout(() => {
      setNotiProps((prev) => ({ ...prev, open: false }));
    }, 3000);
  };

  const handleCancel = () => {
    router.push("/dashboard/reviewreport");
  };
  if (isView) {
    return (
      <>
        <Box
          sx={{
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          {/* Header */}
          <Box sx={boxHeaderSxOut}>
            <Typography sx={typographyHeaderSx}>Báo cáo ATVSLĐ</Typography>

            <Box sx={boxHeaderSxIn}>
              <>
                {!isView && (
                  <Button
                    onClick={() => {
                      router.back();
                    }}
                    variant="contained"
                    sx={buttonNewSaveSx}
                  >
                    Trở về
                  </Button>
                )}
                <Button
                  sx={{ ...buttonNewSaveSx }}
                  onClick={() => {
                    handleCancel();
                  }}
                >
                  Hủy bỏ
                </Button>
                <Tooltip title="Báo cáo sẽ tải lần lưu mới nhất" arrow>
                  <Button
                    onClick={handleDownload}
                    variant="contained"
                    sx={buttonNewSaveSx}
                  >
                    Tải báo cáo
                  </Button>
                </Tooltip>
              </>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box sx={{ width: 24 }} />

            {/* Close Icon on the far right */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                visibility: "hidden",
              }}
            >
              <IconButton
                sx={{
                  color: "grey.700",
                  "&:hover": {
                    color: "grey.900",
                  },
                }}
              >
                <IoMdClose style={{ width: 24, height: 24 }} />
              </IconButton>
            </Box>
          </Box>

          {loading ? (
            <Typography textAlign={"center"}>Đang tải dữ liệu...</Typography>
          ) : error ? (
            <Typography color="error">{error}</Typography>
          ) : reportData ? (
            <BaoCaoATVSLD
              data={JSON.parse(localStorage.getItem("reportData") as string)}
            />
          ) : (
            <Typography textAlign={"center"}>
              Không có dữ liệu để hiển thị
            </Typography>
          )}
        </Box>
        <NotificationDialog {...notiProps} />
      </>
    );
  }
};

export default ReviewDetail;
