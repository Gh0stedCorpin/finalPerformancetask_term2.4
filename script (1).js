let count = 0;
let sum = 0;

function add(price) {
  count++;
  sum += price;
  document.getElementById('count').textContent = count;
  document.getElementById('total').textContent = sum.toFixed(2);
}

function clearOrder() {
  count = 0;
  sum = 0;
  document.getElementById('count').textContent = 0;
  document.getElementById('total').textContent = "0.00";
}

function go(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

const links = document.querySelectorAll('.link');
links.forEach(item => {
  item.addEventListener('click', () => {
    links.forEach(link => link.classList.remove('active'));
    item.classList.add('active');
  });
});

document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('msg').textContent = "Message sent!";
  this.reset();
});
