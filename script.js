/**
 * Portfolio Bootstrap Entry Point
 */
document.addEventListener('DOMContentLoaded', () => {
  const yearElem = document.getElementById('year');
  if (yearElem) {
    yearElem.textContent = new Date().getFullYear();
  }

  if (window.PortfolioCanvas && typeof window.PortfolioCanvas.init === 'function') {
    window.PortfolioCanvas.init();
  }

  if (window.PortfolioInteractions && typeof window.PortfolioInteractions.init === 'function') {
    window.PortfolioInteractions.init();
  }
});
