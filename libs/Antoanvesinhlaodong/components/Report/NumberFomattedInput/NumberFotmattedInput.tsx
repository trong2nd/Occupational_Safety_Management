import React, { useState, useEffect } from "react";
import { TextField } from "@mui/material";
import { styleMillionSx } from "@libs/Antoanvesinhlaodong/pages/report/[pageType]";

interface NumberFormattedInputProps {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
}
const NumberFormattedInput: React.FC<NumberFormattedInputProps> = ({
  label,
  value = "",
  onChange,
}) => {
  const [displayValue, setDisplayValue] = useState("");

  useEffect(() => {
    if (value === null || value === undefined) {
      setDisplayValue("");
    } else {
      const numericValue = parseFloat(String(value).replace(/,/g, "."));
      if (isNaN(numericValue)) {
        setDisplayValue("");
        return;
      }

      let formatted = numericValue.toLocaleString("vi-VN", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 1,
      });

      const stringValue = String(value);
      if (stringValue.endsWith(".") && !formatted.includes(".")) {
        formatted += ".";
      } else if (stringValue.endsWith(",") && !formatted.includes(",")) {
        formatted += ",";
      }
      setDisplayValue(formatted);
    }
  }, [value]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target.value;

    if (input === "") {
      setDisplayValue("");
      onChange(null);
      return;
    }

    let cleanedInput = input.replace(/\./g, "").replace(/,/g, ".");

    if (cleanedInput.endsWith(".")) {
      setDisplayValue(input);
      onChange(parseFloat(cleanedInput));
      return;
    }

    const parts = cleanedInput.split(".");
    if (parts.length > 2) {
      cleanedInput = parts[0] + "." + parts.slice(1).join("");
    }

    if (cleanedInput.includes(".")) {
      const decimalIndex = cleanedInput.indexOf(".");
      if (cleanedInput.length - 1 - decimalIndex > 1) {
        cleanedInput = cleanedInput.substring(0, decimalIndex + 2);
      }
    }

    const numericValue = parseFloat(cleanedInput);

    if (isNaN(numericValue)) {
      onChange(null);
      setDisplayValue(input);
      return;
    }

    onChange(parseFloat(cleanedInput));
  };

  const handleBlur = () => {
    // console.log(`handleBlur: value = ${value}`);
    if (value === null || value === undefined) {
      setDisplayValue("");
      onChange(null);
      return;
    }

    const numericValue = parseFloat(String(value).replace(/,/g, "."));
    if (isNaN(numericValue)) {
      setDisplayValue("");
      onChange(null);
      return;
    }

    const formatted = numericValue.toLocaleString("vi-VN", {
      minimumFractionDigits: 1, // Always show one decimal on blur
      maximumFractionDigits: 1,
    });
    setDisplayValue(formatted);
  };

  return (
    <TextField
      label={label}
      value={displayValue}
      onChange={handleChange}
      onBlur={handleBlur}
      fullWidth
      variant="outlined"
      inputProps={{
        inputMode: "decimal",
        pattern: "[0-9]+([.,][0-9])?",
      }}
      InputProps={{
        endAdornment: <span style={styleMillionSx}>Triệu đồng</span>,
      }}
    />
  );
};

export default NumberFormattedInput;
