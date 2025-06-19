import { Box, Typography, Container, Grid } from "@mui/material";

export default function ThongTinChung() {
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
                Tên<sup>1</sup>:
                ...............................................................
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Ngành nghề sản xuất kinh doanh<sup>2</sup>:
                ...............................................................
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Loại hình<sup>3</sup>:
                ...............................................................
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
                Địa chỉ: (Số nhà, đường phố, quận, huyện, thị xã):
                ...............................................................
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography>
                Điện thoại:
                ...............................................................
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
}
