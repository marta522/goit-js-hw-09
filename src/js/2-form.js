const form = document.querySelector('.feedback-form');
const inputEmail = form.elements.email;
const textarea = form.elements.message;
const savedState = localStorage.getItem('feedback-form-state');

const formData = {
  email: inputEmail.value.trim(),
  message: textarea.value.trim(),
};
if (savedState) {
  const state = JSON.parse(savedState);
  formData.email = state.email ?? '';
  formData.message = state.message ?? '';
  inputEmail.value = state.email;
  textarea.value = state.message;
}
form.addEventListener('input', () => {
  formData.email = inputEmail.value.trim();
  formData.message = textarea.value.trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formData.email || !formData.message) {
    console.log('Fill please all fields');
    return;
  }

  console.log(formData);
  localStorage.removeItem('feedback-form-state');
  form.reset();

  formData.email = '';
  formData.message = '';
});
