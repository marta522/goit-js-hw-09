const form = document.querySelector('form');
const inputEmail = document.querySelector('input');
const textarea = document.querySelector('textarea');
const savedState = localStorage.getItem('feedback-form-state');

const formState = {
  email: inputEmail.value.trim(),
  message: textarea.value.trim(),
};
if (savedState) {
  const state = JSON.parse(savedState);
  inputEmail.value = state.email;
  textarea.value = state.message;
}
form.addEventListener('input', () => {
  formState.email = inputEmail.value.trim();
  formState.message = textarea.value.trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formState.email || !formState.message) {
    console.log('Fill please all fields');
    return;
  }

  console.log(formState);
  localStorage.removeItem('feedback-form-state');
  form.reset();
});
