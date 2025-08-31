const book = document.querySelector('.book');

book.addEventListener('mouseenter', () => {
  book.style.transform = 'rotateY(-10deg) rotateX(41deg)';
});

book.addEventListener('mouseleave', () => {
  book.style.transform = 'rotateY(0deg) rotateX(0deg)';
});
