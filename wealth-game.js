/* Native details provides click and keyboard support. Close on Escape or outside click. */
const eventDropdown = document.querySelector('.event-dropdown');
if (eventDropdown) {
  document.addEventListener('click', (event) => {
    if (!eventDropdown.contains(event.target)) eventDropdown.open = false;
  });
  eventDropdown.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => { eventDropdown.open = false; });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && eventDropdown.open) {
      eventDropdown.open = false;
      eventDropdown.querySelector('summary').focus();
    }
  });
}
