/*=============== EMAIL JS ===============*/
// Crea una cuenta en https://www.emailjs.com y reemplaza estos valores.
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY',
  EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID',
  EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'

const contactForm = document.getElementById('contact-form'),
  contactMessage = document.getElementById('contact-message')

const showMessage = (text, ok) => {
  contactMessage.textContent = text
  contactMessage.classList.toggle('error', !ok)
  setTimeout(() => (contactMessage.textContent = ''), 5000)
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault()

    if (!contactForm.checkValidity()) {
      showMessage('Completa todos los campos', false)
      return
    }

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm, { publicKey: EMAILJS_PUBLIC_KEY })
      .then(() => {
        showMessage('Mensaje enviado ✔', true)
        contactForm.reset()
      })
      .catch(() => showMessage('¡Ups! Algo salió mal...', false))
  })
}
