"use client";
import React from "react";
import { Grid, TextField, Typography } from "@mui/material";

interface FractionInputProps {
  label: string;
  valueNumerator: string;
  valueDenominator: string;
  onChangeNumerator: (value: string) => void;
  onChangeDenominator: (value: string) => void;
}

const FractionInput: React.FC<FractionInputProps> = ({
  label,
  valueNumerator,
  valueDenominator,
  onChangeNumerator,
  onChangeDenominator,
}) => {
  const [error, setError] = React.useState("");

  // Tạo giá trị hiển thị trong TextField từ numerator và denominator
  const inputValue =
    valueNumerator && valueDenominator
      ? `${valueNumerator}/${valueDenominator}`
      : valueNumerator || valueDenominator
      ? `${valueNumerator}/${valueDenominator}`
      : "";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();

    // Nếu trường rỗng, xóa cả tử số và mẫu số
    if (value === "") {
      onChangeNumerator("");
      onChangeDenominator("");
      setError("");
      return;
    }

    // Kiểm tra định dạng phân số (tử số/mẫu số)
    const fractionMatch = value.match(/^(\d*)\/(\d*)$/);
    if (!fractionMatch) {
      setError("Vui lòng nhập theo định dạng tử số/mẫu số (ví dụ: 3/5)");
      return;
    }

    const [, numerator, denominator] = fractionMatch;

    // Kiểm tra giá trị rỗng
    if (numerator === "" || denominator === "") {
      onChangeNumerator(numerator);
      onChangeDenominator(denominator);
      setError("");
      return;
    }

    // Chuyển đổi sang số
    const numValue = parseFloat(numerator);
    const denValue = parseFloat(denominator);

    // Kiểm tra tính hợp lệ
    if (isNaN(numValue) || isNaN(denValue)) {
      setError("Tử số và mẫu số phải là số hợp lệ");
      return;
    }
    if (numValue < 0 || denValue <= 0) {
      setError("Tử số và mẫu số phải không âm, mẫu số phải lớn hơn 0");
      return;
    }
    if (numValue > denValue) {
      setError("Tử số không được lớn hơn mẫu số");
      return;
    }

    // Cập nhật giá trị nếu hợp lệ
    onChangeNumerator(numerator);
    onChangeDenominator(denominator);
    setError("");
  };

  return (
    <Grid container spacing={2} alignItems="center">
      <Grid size={12}>
        <Typography>{label}</Typography>
      </Grid>
      <Grid size={12}>
        <TextField
          fullWidth
          value={inputValue}
          onChange={handleChange}
          placeholder="tử số/mẫu số (ví dụ: 3/5)"
          error={!!error}
          helperText={error || "Nhập phân số theo định dạng tử số/mẫu số"}
        />
      </Grid>
    </Grid>
  );
};

export default FractionInput;
