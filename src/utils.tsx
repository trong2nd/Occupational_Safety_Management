// 1. Thêm hàm kiểm tra email
function isValidEmail(email: string): boolean {
  // regex đơn giản: có dạng xxx@yyy.zz
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (trimmed === "" || trimmed.length < 10) return false;
  if (!/^\d+$/.test(trimmed)) return false; // chỉ cho phép chữ số
  return true;
}

function isTodayWithinRangeRaw(startDate: string, endDate: string): boolean {
  const today = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  return today > start && today < end;
}

function isTodayWithinRange_Start(startDate: Date): boolean {
  const today = new Date();
  return today < startDate;
}

function isTodayWithinRange_End(endDate: Date): boolean {
  const today = new Date();
  return today > endDate;
}

function isPrevEndDateOfBussinessDay(
  dateCreated: Date,
  endDate: Date
): boolean {
  return dateCreated < endDate;
}

function isPrevStartDateOfBussinessDay(
  dateCreated: Date,
  startDate: Date
): boolean {
  return dateCreated < startDate;
}

function isNextEndDateOfBussinessDay(
  dateCreated: Date,
  endDate: Date
): boolean {
  return dateCreated > endDate;
}

function formatNumberWithCommaAndDot(value: number): string {
  return value.toLocaleString("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function parseFraction(
  input: string | { numerator: number; denominator: number }
): {
  numerator: number;
  denominator: number;
} {
  if (typeof input === "string") {
    const [numStr, denomStr] = input.split("/");
    return {
      numerator: parseInt(numStr) || 0,
      denominator: parseInt(denomStr) || 0,
    };
  }

  return {
    numerator: input.numerator ?? 0,
    denominator: input.denominator ?? 0,
  };
}

export {
  isValidEmail,
  isValidPhone,
  isTodayWithinRangeRaw,
  isPrevEndDateOfBussinessDay,
  isNextEndDateOfBussinessDay,
  isTodayWithinRange_Start,
  isTodayWithinRange_End,
  isPrevStartDateOfBussinessDay,
  formatNumberWithCommaAndDot,
  parseFraction,
};
