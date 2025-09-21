(function acceptAllInvites() {
  const buttons = Array.from(document.querySelectorAll('button'))
    .filter(btn => btn.innerText.trim().toLowerCase() === 'accept');

  if (buttons.length === 0) {
    console.log('No Accept buttons found.');
    return;
  }

  console.log(`Found ${buttons.length} invitations. Accepting...`);

  buttons.forEach((btn, index) => {
    setTimeout(() => {
      btn.click();
      console.log(`Accepted invitation ${index + 1}`);
    }, index * 500); // slight delay between clicks
  });
})();
