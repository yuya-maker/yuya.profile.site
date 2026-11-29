const messages = [
  '見に来てくれてありがとうございます！',
  'これからも新しいことに挑戦していきます！',
  '少しずつ学びながら成長していきたいです！'
];
let index = 0;
const button = document.getElementById('changeButton');
const result = document.getElementById('result');
button.addEventListener('click', () => {
  result.textContent = messages[index];
  index = (index + 1) % messages.length;
});
