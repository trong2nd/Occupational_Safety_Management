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

export { isValidEmail, isValidPhone };
