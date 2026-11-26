// sever.js - Xử lý sự kiện tab Sever Key
document.addEventListener('DOMContentLoaded', () => {
  const getSeverKeyBtn = document.getElementById('getSeverKeyBtn');
  
  if (getSeverKeyBtn) {
    getSeverKeyBtn.addEventListener('click', () => {
      // Mở link trực tiếp, không hỏi gì thêm
      window.open('https://duymmo.io.vn/ctvkey/keyfree.php', '_blank');
    });
  }
});
