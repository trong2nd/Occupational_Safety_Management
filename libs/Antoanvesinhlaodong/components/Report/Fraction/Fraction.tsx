// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { TextField } from "@mui/material";

// // interface FractionValue {
// //   numerator: number;
// //   denominator: number;
// // }

// // interface FractionInputProps {
// //   value: FractionValue;
// //   onChange: (val: FractionValue) => void;
// //   label: string;
// //   error?: boolean;
// //   helperText?: string;
// // }

// // const FractionInput: React.FC<FractionInputProps> = ({
// //   value,
// //   onChange,
// //   label,
// // }) => {
// //   const [input, setInput] = useState("");
// //   const [error, setError] = useState(false);

// //   useEffect(() => {
// //     if (
// //       typeof value.numerator === "number" &&
// //       typeof value.denominator === "number"
// //     ) {
// //       setInput(`${value.numerator}/${value.denominator}`);
// //     }
// //   }, [value]);

// //   const isValidFraction = (val: string): boolean => {
// //     const parts = val.split("/");
// //     if (parts.length !== 2) return false;

// //     const num = Number(parts[0]);
// //     const denom = Number(parts[1]);

// //     return !isNaN(num) && !isNaN(denom) && denom !== 0 && num <= denom;
// //   };

// //   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const val = e.target.value;
// //     setInput(val);

// //     if (isValidFraction(val)) {
// //       const [numStr, denomStr] = val.split("/");
// //       onChange({
// //         numerator: Number(numStr),
// //         denominator: Number(denomStr),
// //       });
// //       setError(false);
// //     } else {
// //       setError(true);
// //     }
// //   };

// //   return (
// //     <TextField
// //       label={label}
// //       variant="outlined"
// //       fullWidth
// //       value={input}
// //       onChange={handleChange}
// //       error={error}
// //       helperText={error ? "Nhập đúng định dạng a/b với b ≠ 0 và a ≤ b" : ""}
// //     />
// //   );
// // };

// // export default FractionInput;
// "use client";
// import React, { useState, useEffect } from "react";
// import { TextField } from "@mui/material";

// interface FractionValue {
//   numerator: number;
//   denominator: number;
// }

// interface FractionInputProps {
//   value: FractionValue;
//   onChange: (val: FractionValue) => void;
//   label: string;
//   error?: boolean;
//   helperText?: string;
// }

// const FractionInput: React.FC<FractionInputProps> = ({
//   value,
//   onChange,
//   label,
//   error: externalError,
//   helperText: externalHelperText,
// }) => {
//   const [input, setInput] = useState("");
//   const [internalError, setInternalError] = useState(false);
//   const [internalHelperText, setInternalHelperText] = useState("");

//   useEffect(() => {
//     if (
//       typeof value.numerator === "number" &&
//       typeof value.denominator === "number"
//     ) {
//       setInput(`${value.numerator}/${value.denominator}`);
//     }
//   }, [value]);

//   const isValidFraction = (val: string): boolean => {
//     const parts = val.split("/");
//     if (parts.length !== 2) return false;

//     const num = Number(parts[0]);
//     const denom = Number(parts[1]);

//     return !isNaN(num) && !isNaN(denom) && denom !== 0 && num <= denom;
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const val = e.target.value;
//     setInput(val);

//     if (isValidFraction(val)) {
//       const [numStr, denomStr] = val.split("/");
//       onChange({
//         numerator: Number(numStr),
//         denominator: Number(denomStr),
//       });
//       setInternalError(false);
//       setInternalHelperText("");
//     } else {
//       setInternalError(true);
//       setInternalHelperText("Nhập đúng định dạng a/b với b ≠ 0 và a ≤ b");
//     }
//   };

//   // Use external error and helperText if provided; otherwise, fall back to internal
//   const displayError = externalError ?? internalError;
//   const displayHelperText = externalError
//     ? externalHelperText
//     : internalHelperText;

//   return (
//     <TextField
//       label={label}
//       variant="outlined"
//       fullWidth
//       value={input}
//       onChange={handleChange}
//       error={displayError}
//       helperText={displayHelperText}
//     />
//   );
// };

// export default FractionInput;

"use client";
import React, { useState, useEffect } from "react";
import { TextField } from "@mui/material";

interface FractionValue {
  numerator: number;
  denominator: number;
}

interface FractionInputProps {
  value: FractionValue;
  onChange: (val: FractionValue) => void;
  label: string;
  error?: boolean;
  helperText?: string;
}

const FractionInput: React.FC<FractionInputProps> = ({
  value,
  onChange,
  label,
  error: externalError,
  helperText: externalHelperText,
}) => {
  const [input, setInput] = useState("");
  const [internalError, setInternalError] = useState(false);
  const [internalHelperText, setInternalHelperText] = useState("");

  useEffect(() => {
    if (value.numerator === 0 && value.denominator === 0) {
      setInput("");
      setInternalError(false);
      setInternalHelperText("");
    } else if (
      typeof value.numerator === "number" &&
      typeof value.denominator === "number"
    ) {
      const inputValue = `${value.numerator}/${value.denominator}`;
      setInput(inputValue);

      if (!isValidFraction(inputValue)) {
        setInternalError(true);
        setInternalHelperText("Nhập đúng định dạng a/b với b ≠ 0 và a ≤ b");
      } else {
        setInternalError(false);
        setInternalHelperText("");
      }
    }

    // console.log("useEffect: value =", value, "input =", input);
  }, [value]);

  const isValidFraction = (val: string): boolean => {
    if (!val) return true;
    const parts = val.split("/");
    if (parts.length !== 2) return false;

    const num = Number(parts[0]);
    const denom = Number(parts[1]);

    return !isNaN(num) && !isNaN(denom) && denom !== 0 && num <= denom;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);

    if (val === "") {
      onChange({ numerator: 0, denominator: 0 });
      setInternalError(false);
      setInternalHelperText("");
    } else if (isValidFraction(val)) {
      const [numStr, denomStr] = val.split("/");
      onChange({
        numerator: Number(numStr),
        denominator: Number(denomStr),
      });
      setInternalError(false);
      setInternalHelperText("");
    } else {
      setInternalError(true);
      setInternalHelperText("Nhập đúng định dạng a/b với b ≠ 0 và a ≤ b");
    }

    // console.log("handleChange: input =", val, "internalError =", internalError);
  };

  const displayError = externalError === true ? externalError : internalError;

  const displayHelperText =
    externalError === true ? externalHelperText : internalHelperText;

  return (
    <TextField
      label={label}
      variant="outlined"
      fullWidth
      value={input}
      onChange={handleChange}
      error={displayError}
      helperText={displayHelperText || ""}
    />
  );
};

export default FractionInput;
