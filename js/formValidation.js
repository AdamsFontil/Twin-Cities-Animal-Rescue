const form = document.querySelector('#interest-form');

function showError(inputId, message) {
  const input = document.querySelector(`#${inputId}`);
  const errorSpan = document.querySelector(`#${inputId}-error`);

  input.classList.add('input-error');
  errorSpan.textContent = message;
}

function clearError(inputId) {
  const input = document.querySelector(`#${inputId}`);
  const errorSpan = document.querySelector(`#${inputId}-error`);

  input.classList.remove('input-error');
  errorSpan.textContent = '';
}


form.addEventListener('submit', function(event) {
  event.preventDefault();

  clearError('email');
  clearError('name');
  clearError('experience')

  let isValid = true;

  const name = document.querySelector('#name').value
  const email = document.querySelector('#email').value;
  const experience = document.querySelector('#experience').value

  if (name.length < 6) {
  showError('name', 'Name must be at least 6 characters');
  isValid = false;
  }

  if (email.trim() === '') {
    showError('email', 'Email is required');
    isValid = false;
    }
  else if (!email.includes('@')) {
  showError('email', 'Please enter a valid email address');
  isValid = false;
  }

  if (!experience) {
    showError('experience', 'Experience is required')
  }
  else if (experience < 0 || experience > 100) {
    showError('experience', 'Experience must be between 0 and 100 years')
    isValid = false
  }

  if (isValid) {
    console.log('everything is valid')
    form.submit();

}
});
