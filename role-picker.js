const roleSubjects = {
  top: '回城、控线、单带',
  jungle: '刷野、支援、换资源',
  mid: '线权、游走、转线',
  bot: '配合、发育、输出',
  support: '游走、视野、保护'
};

function roleGuideLinks() {
  return `<div class="lane-guides">${roles.map(role => `
    <a class="lane-guide" href="${docLink(role.id)}">
      <img src="assets/${roleArt[role.id]}-official.jpg" alt="" loading="lazy">
      <span class="lane-guide-copy">
        <strong>${role.name}</strong>
        <small>${roleSubjects[role.id]}</small>
      </span>
    </a>`).join('')}</div>`;
}

function openRoleChooser() {
  let dialog = document.querySelector('#role-dialog');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'role-dialog';
    dialog.setAttribute('aria-labelledby', 'role-dialog-title');
    dialog.innerHTML = `
      <h2 id="role-dialog-title">选择你的位置</h2>
      <button type="button" class="dialog-close" aria-label="关闭位置选择">×</button>
      ${roleGuideLinks()}
      <a class="dialog-foundations" href="${docLink('all')}">读通用思路</a>`;
    document.body.append(dialog);

    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target.closest('a')) {
        dialog.close();
        return;
      }
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom;
      if (outside) dialog.close();
    });
    dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
  }
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

function bindRoleChooser() {
  document.querySelectorAll('[data-choose-role]').forEach(button => {
    button.setAttribute('aria-haspopup', 'dialog');
    button.onclick = openRoleChooser;
  });
}
