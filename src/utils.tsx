// 1. Thêm hàm kiểm tra email
function isValidEmail(email: string): boolean {
    // regex đơn giản: có dạng xxx@yyy.zz
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
export { isValidEmail };  