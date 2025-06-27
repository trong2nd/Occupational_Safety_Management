import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { Box, Typography, Container, Grid } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ThongTinChung() {
  const { user } = useAuth();
  const [department, setDepartment] = useState<DepartmentModel>();

  const query = useSearchParams();

  const getDepartment = async () => {
    // console.log(user);

    const id = query.get("departmentId");

    if (!user?.departmentId && !id) return;

    if (user?.departmentId === id) {
      try {
        const response = await DepartmentService.getById(id);
        setDepartment(response as DepartmentModel);
      } catch (error) {
        console.error("Failed to get user by Id", error);
        setDepartment({} as DepartmentModel);
      }
      return;
    }

    if (id) {
      try {
        const response = await DepartmentService.getById(id);
        setDepartment(response as DepartmentModel);
      } catch (error) {
        console.error("Failed to get user by Id", error);
        setDepartment({} as DepartmentModel);
      }
      return;
    }
  };

  useEffect(() => {
    getDepartment();
  }, []);

  return (
    <Container sx={{ backgroundColor: "#fff" }}>
      <Box>
        <Typography fontWeight="bold">ĐỊA PHƯƠNG: ……………</Typography>
        <Typography fontWeight="bold">DOANH NGHIỆP, CƠ SỞ:……………</Typography>
        <Typography>
          <b>
            <i>Kính gửi:</i>
          </b>{" "}
          Sở Lao động – Thương binh và Xã hội tỉnh, thành phố ……………
        </Typography>

        <Typography
          variant="h6"
          align="center"
          sx={{ mt: 3, mb: 1, fontWeight: "bold", textTransform: "uppercase" }}
        >
          BÁO CÁO CÔNG TÁC AN TOÀN VỆ SINH LAO ĐỘNG
        </Typography>
        <Typography align="center">Năm ……………</Typography>

        <Box mt={3}>
          <Grid container spacing={1}>
            <Grid size={12}>
              <Typography>
                Tên<sup>1</sup>: {""}
                {department?.name}
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Ngành nghề sản xuất kinh doanh<sup>2</sup>: {""}
                {department?.businessMain}
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Loại hình<sup>3</sup>: {""}
                {department?.businessType}
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Cơ quan cấp trên trực tiếp quản lý<sup>4</sup>:
                ...............................................................
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Địa chỉ: (Số nhà, đường phố, quận, huyện, thị xã): {""}
                {department?.address}, {department?.ward},{" "}
                {department?.district}, {department?.province}
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Điện thoại: {""}
                {department?.detail?.phone}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
}
