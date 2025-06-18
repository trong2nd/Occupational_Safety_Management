import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import { useParams, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import { RiCheckDoubleFill } from "react-icons/ri";

const closeIconWidth = 24;

const layoutSx = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  mt: 2,
  width: "100%",
  height: "100%",
  overflow: "auto",
};

const layoutHeaderButtonSx = {
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
  padding: "0 16px",
};

const buttonCancelSx = {
  width: 115,
  height: 40,
  fontWeight: 700,
  fontSize: "14px",
  lineHeight: "24px",
  border: "1px solid #919EAB",
  color: "#919EAB",
};

const buttonNextSx = {
  width: 115,
  height: 40,
  fontWeight: 700,
  fontSize: "14px",
  lineHeight: "24px",
  bgcolor: "var(--color-primary)",
  color: "white",
};

const styleMillionSx = {
  marginLeft: 5,
  color: "#919EAB",
  fontWeight: 400,
  fontSize: 12,
  lineHeight: "16px",
  whiteSpace: "nowrap",
};

const ReportDetail = () => {
  const pageType = useParams();

  const [id, setId] = useState<string>();

  // const isView = pageType?.pageType === "view";
  // const isCreate = pageType?.pageType === "create";
  const isEdit = pageType?.pageType === "edit";

  const query = useSearchParams();

  useEffect(() => {
    const id = query.get("id");
    if (id) {
      setId(id);
    }
  }, [id]);

  // if (isView) return <div>view</div>;
  // if (isCreate) return <div>create</div>;
  // if (isEdit) return <div>edit</div>;

  return (
    <>
      <Box sx={layoutSx}>
        {/* Button top */}
        <Box sx={layoutHeaderButtonSx}>
          <Box></Box>

          <Box sx={{ display: "flex", gap: "8px" }}>
            <Button sx={buttonCancelSx}>Hủy bỏ</Button>
            <Button sx={buttonNextSx}>Tiếp tục</Button>
          </Box>
        </Box>

        {/* Info header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Box sx={{ width: closeIconWidth }} />

          <Box sx={{ display: "flex", alignItems: "center" }}>
            {/* Step 1 */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  bgcolor: "var(--color-primary)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mr: 1,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: "bold" }}
                >
                  {!isEdit ? <RiCheckDoubleFill /> : 1}
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{ color: "#333", whiteSpace: "nowrap" }}
              >
                Khai báo
              </Typography>
              <Box>
                <Divider
                  sx={{
                    width: "134px",
                    mx: 2,
                    borderColor: "#bdbdbd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  orientation="horizontal"
                  variant="middle"
                  flexItem
                />
              </Box>
            </Box>

            {/* Step 2 */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  bgcolor: `${!isEdit ? "var(--color-primary)" : "#B0BEC5"}`, // Grey for inactive step
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mr: 1,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: "bold" }}
                >
                  2
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{ color: "#777", whiteSpace: "nowrap" }}
              >
                Xem khai báo
              </Typography>
            </Box>
          </Box>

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
              <IoMdClose
                style={{ width: closeIconWidth, height: closeIconWidth }}
              />
            </IconButton>
          </Box>
        </Box>

        <Box p={3}>
          {/* 1. Thông tin lao động */}
          <Section title="1. Thông tin lao động">
            <Grid container spacing={2}>
              {[
                "Tổng số lao động",
                "Người làm công tác ATVSLĐ",
                "Người làm công tác y tế",
                "Lao động nữ",
                "Lao động làm việc trong điều kiện độc hại",
                "Lao động là người chưa thành niên",
                "Lao động dưới 15 tuổi",
                "Lao động người khuyết tật",
                "Lao động người cao tuổi",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} type="number" />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 2. Thông tin tai nạn lao động */}
          <Section title="2. Thông tin tai nạn lao động">
            <Grid container spacing={2}>
              {[
                "Tổng số vụ TNLĐ",
                "Số vụ có người chết",
                "Số người bị TNLĐ",
                "Số người chết vì TNLĐ",
                "Tổng chi phí cho TNLĐ",
                "Số ngày công vì TNLĐ",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} type="number" />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 3. Bệnh nghề nghiệp */}
          <Section title="3. Bệnh nghề nghiệp" hidden={true}>
            <Grid container spacing={2}>
              {[
                "Tổng số người bị BNN tới thời điểm BC",
                "Số người mắc mới BNN",
                "Số ngày công nghỉ phép về BNN",
                "Số người phải nghỉ trước tuổi hưu vì BNN",
                "Tổng chi phí BNN phát sinh trong năm",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    sx={{ width: "100%" }}
                    fullWidth
                    label={label}
                    type="number"
                    InputProps={{
                      endAdornment:
                        label.includes("chi phí") ||
                        label.includes("BNN phát sinh") ? (
                          <span style={styleMillionSx}>Triệu đồng</span>
                        ) : null,
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 4. Kết quả phân loại sức khỏe */}
          <Section title="4. Kết quả phân loại sức khoẻ của người lao động">
            <Grid container spacing={2}>
              {[
                "Loại I (Người)",
                "Loại II (Người)",
                "Loại III (Người)",
                "Loại IV (Người)",
                "Loại V (Người)",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} type="number" />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 5. Huấn luyện về vệ sinh an toàn lao động */}
          <Section
            title="5. Huấn luyện về vệ sinh an toàn lao động"
            hidden={true}
          >
            <Grid container spacing={2}>
              {[
                "Nhóm 1: SL huấn luyện/SL hiện có (người/người)",
                "Nhóm 2: SL huấn luyện/SL hiện có (người/người)",
                "Nhóm 3: SL huấn luyện/SL hiện có (người/người)",
                "Trong đó: Tự huấn luyện",
                "Thuê tổ chức cung cấp dịch vụ huấn luyện",
                "Nhóm 4: SL huấn luyện/SL hiện có (người/người)",
                "Nhóm 5: SL huấn luyện/SL hiện có (người/người)",
                "Nhóm 6: SL huấn luyện/SL hiện có (người/người)",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} />
                </Grid>
              ))}

              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Tổng chi phí huấn luyện"
                  type="number"
                  InputProps={{
                    endAdornment: (
                      <span style={styleMillionSx}>Triệu đồng</span>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </Section>

          {/* 6. Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về ATVSLĐ */}
          <Section title="6. Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về ATVSLĐ">
            <Grid container spacing={2}>
              {[
                "Tổng số",
                "Máy có yêu cầu nghiêm ngặt về ATVSLĐ đang sử dụng",
                "Số đã được kiểm định",
                "Số chưa được kiểm định",
                "Số đã được khai báo",
                "Số chưa được khai báo",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} type="number" />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 7. Thời gian làm việc, thời gian nghỉ ngơi */}
          <Section title="7. Thời gian làm việc, thời gian nghỉ ngơi">
            <Grid container spacing={2}>
              {[
                "Tổng số người làm thêm trong năm (người)",
                "Tổng số giờ làm thêm trong năm (người)",
                "Số giờ làm thêm cao nhất trong 1 tháng (người)",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} type="number" />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 8. Bồi dưỡng chống độc hại bằng hiện vật */}
          <Section
            title="8. Bồi dưỡng chống độc hại bằng hiện vật"
            hidden={true}
          >
            <Grid container spacing={2}>
              <Grid size={4}>
                <TextField fullWidth label="Tổng số người" type="number" />
              </Grid>
              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Tổng chi phí quy định tại điểm 10"
                  type="number"
                  InputProps={{
                    endAdornment: (
                      <span style={styleMillionSx}>Triệu đồng</span>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </Section>

          {/* 9. Tình hình quan trắc môi trường */}
          <Section title="9. Tình hình quan trắc môi trường" hidden={true}>
            <Grid container spacing={2}>
              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Số mẫu quan trắc môi trường lao động (Mẫu)"
                  type="number"
                />
              </Grid>

              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Số mẫu không đạt tiêu chuẩn (Mẫu)"
                  type="number"
                />
              </Grid>

              <Grid size={4}></Grid>

              {[
                "Mẫu nhiệt độ không đạt (Mẫu/Mẫu)",
                "Mẫu độ ẩm không đạt (Mẫu/Mẫu)",
                "Mẫu tốc độ gió không đạt (Mẫu/Mẫu)",

                "Mẫu ánh sáng không đạt (Mẫu/Mẫu)",
                "Mẫu tiếng ồn không đạt (Mẫu/Mẫu)",
                "Mẫu bụi không đạt (Mẫu/Mẫu)",

                "Mẫu rung không đạt (Mẫu/Mẫu)",
                "Mẫu hơi khí độc không đạt (Mẫu/Mẫu)",
                "Mẫu phóng xạ không đạt (Mẫu/Mẫu)",

                "Mẫu điện từ trường không đạt (Mẫu/Mẫu)",
                "Mẫu khác không đạt (Mẫu/Mẫu)",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 10. Chi phí thực hiện kế hoạch ATVSLĐ */}
          <Section title="10. Chi phí thực hiện kế hoạch ATVSLĐ" hidden={true}>
            <Grid container spacing={2}>
              {[
                "Các biện pháp kỹ thuật an toàn",
                "Các biện pháp kỹ thuật vệ sinh",
                "Trang bị phương tiện bảo vệ cá nhân",
                "Chăm sóc sức khỏe người lao động",
                "Tuyên truyền huấn luyện",
                "Đánh giá nguy cơ rủi ro về ATVSLĐ",
                "Chi khác",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    type="number"
                    label={label}
                    InputProps={{
                      endAdornment: (
                        <span style={styleMillionSx}>Triệu đồng</span>
                      ),
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 11. Tổ chức cung cấp dịch vụ */}
          <Section title="11. Tổ chức cung cấp dịch vụ">
            <Grid container spacing={2}>
              <Grid size={20}>
                <TextField
                  fullWidth
                  label="Tên tổ chức dịch vụ ATVSLĐ được thuê"
                />
              </Grid>
              <Grid size={20}>
                <TextField
                  fullWidth
                  label="Tên tổ chức dịch vụ y tế được thuê"
                />
              </Grid>
            </Grid>
          </Section>

          {/* 12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ */}
          <Section title="12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ">
            <Grid container spacing={2}>
              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Tháng / Năm"
                  placeholder="MM/YYYY"
                />
              </Grid>
            </Grid>
          </Section>
        </Box>
      </Box>
    </>
  );
};

function Section({
  title,
  hidden = false,
  children,
}: {
  title: string;
  hidden?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Box mb={2}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row",
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          {title}
        </Typography>
        {hidden && (
          <Typography mt={2} textAlign={"right"} color="error">
            *** Lưu ý: nhập số tiền theo đơn vị Triệu đồng
          </Typography>
        )}
      </Box>
      {children}
      <Divider sx={{ mt: 3 }} />
    </Box>
  );
}

export default ReportDetail;
