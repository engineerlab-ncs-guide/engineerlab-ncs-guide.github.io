(() => {
  const event = document.getElementById('coupon-dec-event');
  if (!event || Date.now() >= Date.parse('2026-12-28T00:00:00+09:00')) return;
  event.after(event.content.cloneNode(true));
})();
