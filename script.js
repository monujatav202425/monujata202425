
// Simple script: copies contact email to clipboard when the form button is clicked.
document.addEventListener('DOMContentLoaded', () => {
  const sendBtn = document.getElementById('sendBtn');
  const copyMsg = document.getElementById('copyMsg');
  const email = 'monujatav202425@gmail.com';
  sendBtn.addEventListener('click', (e) => {
    e.preventDefault();
    navigator.clipboard && navigator.clipboard.writeText(email).then(() => {
      copyMsg.textContent = 'Email copied to clipboard — paste into your mail client.';
    }).catch(() => {
      copyMsg.textContent = 'Could not copy automatically — please use: ' + email;
    });
  });
});
