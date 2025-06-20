// components/NumberFormattedInput.js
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
  value,
  onChange,
}) => {
  const [displayValue, setDisplayValue] = useState("");

  useEffect(() => {
    if (value === null || value === undefined) {
      setDisplayValue("");
    } else {
      // Ensure value is treated as a number for formatting
      const numericValue = parseFloat(String(value).replace(/,/g, "."));
      if (isNaN(numericValue)) {
        setDisplayValue("");
        return;
      }

      let formatted = numericValue.toLocaleString("vi-VN", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 1,
      });

      // Handle cases where the original value might have a trailing decimal
      // This is crucial for user experience when typing "123." or "123,"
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

    // Ensure only one decimal point
    const parts = cleanedInput.split(".");
    if (parts.length > 2) {
      cleanedInput = parts[0] + "." + parts.slice(1).join("");
    }

    // Limit to one decimal place if a decimal exists
    if (cleanedInput.includes(".")) {
      const decimalIndex = cleanedInput.indexOf(".");
      if (cleanedInput.length - 1 - decimalIndex > 1) {
        cleanedInput = cleanedInput.substring(0, decimalIndex + 2);
      }
    }

    // Convert to a number for internal validation, but keep as string for trailing decimal display
    const numericValue = parseFloat(cleanedInput);

    if (isNaN(numericValue)) {
      onChange(null); // Or some other default for invalid number input
      setDisplayValue(input); // Still display what user typed
      return;
    }

    // Pass the cleaned string representation to the parent.
    // This allows the parent to store '123.5' or '123.' (if actively typing)
    // The `useEffect` will then format it for display.
    onChange(parseFloat(cleanedInput));
  };

  const handleBlur = () => {
    // console.log(`handleBlur: value = ${value}`);
    if (value === null || value === undefined) {
      setDisplayValue("");
      onChange(null); // Ensure parent state is truly null/empty on blur if input is empty
      return;
    }
    // On blur, ensure the value is a number and format it with exactly one decimal place if applicable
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
    // Optionally, if you want the parent to always store a number on blur:
    // onChange(numericValue);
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
      // Add the "Triệu đồng" adornment
      InputProps={{
        endAdornment: <span style={styleMillionSx}>Triệu đồng</span>,
      }}
    />
  );
};

export default NumberFormattedInput;
