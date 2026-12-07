document.addEventListener('DOMContentLoaded', () => {
  const groups = document.querySelectorAll('.folder-group');

  document.querySelectorAll('.folder-sub-title').forEach((title) => {
    title.addEventListener('click', () => {
      const group = title.closest('.folder-group');
      const wasOpen = !group.classList.contains('collapsed');

      // 1) Cierra TODAS las carpetas
      groups.forEach((g) => {
        g.classList.add('collapsed');
        const arrow = g.querySelector('.folder-arrow');
        if (arrow) arrow.textContent = '▸';
      });

      // 2) Si la que pinchaste estaba cerrada, ábrela
      if (!wasOpen) {
        group.classList.remove('collapsed');
        const arrow = group.querySelector('.folder-arrow');
        if (arrow) arrow.textContent = '▾';
      }
    });
  });
});