function generateWish() {
  const imageInput = document.getElementById('imageUpload');
  const message = document.getElementById('messageInput').value;
  const previewImage = document.getElementById('previewImage');
  const previewMessage = document.getElementById('previewMessage');
  const previewSection = document.getElementById('preview');

  if (imageInput.files && imageInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      previewImage.src = e.target.result;
      previewMessage.textContent = message;
      previewSection.style.display = 'block';
    };
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    previewMessage.textContent = message;
    previewImage.src = '';
    previewSection.style.display = 'block';
  }
}
