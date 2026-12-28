// The email form, answered on the page. Without this file it still works: Kit answers on a page of its own.
const form = document.getElementById('signup');
const says = document.getElementById('says');
const button = form.querySelector('button');

form.addEventListener('submit', async event => {
  event.preventDefault();
  button.disabled = true;
  says.textContent = '';
  try {
    const answer = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    const { status } = await answer.json();
    if (status === 'success') {
      form.classList.add('sent');
      says.textContent = 'Nearly there. Tap the link we’ve emailed you.';
      return;
    }
    if (status === 'failed') {
      says.textContent = 'That email didn’t work. Check it and try again.';
      button.disabled = false;
      return;
    }
  } catch {
    // Kit's own page takes it from here
  }
  // anything else, such as Kit checking for robots, needs its own page
  button.disabled = false;
  form.submit();
});
