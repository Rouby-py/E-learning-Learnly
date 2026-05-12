function createOrderNumber() {
  const datePart = new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `LV-${datePart}-${randomPart}`;
}

module.exports = {
  createOrderNumber
};
