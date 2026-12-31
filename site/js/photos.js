// 객실 사진을 누르면 바로 뒤의 <dialog>에 전체 사진을 보여줍니다.
document.querySelectorAll('.photo-open').forEach((button) => {
  const dialog = button.nextElementSibling;
  button.addEventListener('click', () => dialog.showModal());
  // 사진 바깥(어두운 배경)을 누르면 닫습니다.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});
