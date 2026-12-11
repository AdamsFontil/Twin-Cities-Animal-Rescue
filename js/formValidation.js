const form = document.querySelector('#interest-form');

form.addEventListener('submit', function(event) {
event.preventDefault();
console.log('Default submission prevented');
});
