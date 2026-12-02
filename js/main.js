// js/main.js

// mobile menu
var menuBtn = document.querySelector('.menu-btn');
var menu = document.getElementById('menu');
menuBtn.addEventListener('click', function () {
  var isOpen = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// cart counter (products page)
var cartCount = document.getElementById('cart-count');
var addButtons = document.querySelectorAll('.add-btn');
var cart = 0;
addButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    cart = cart + 1;
    cartCount.textContent = cart;
    btn.textContent = 'Added';
    setTimeout(function () { btn.textContent = 'Add to cart'; }, 900);
  });
});

// forms: show a message instead of sending
document.querySelectorAll('form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var note = form.querySelector('.note');
    if (form.id === 'signup-form') {
      var pass = form.querySelectorAll('input[type=password]');
      if (pass[0].value !== pass[1].value) {
        note.style.color = '#b00020';
        note.textContent = 'Passwords do not match';
        return;
      }
      note.style.color = '#2e7d32';
      note.textContent = 'Account created!';
    } else {
      note.textContent = 'Done, thank you!';
    }
    form.reset();
  });
});
