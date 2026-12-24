/* Đổi cách viết trong noi-dung.js (đậm, vệt bút, lệnh, đường link) sang HTML */
window.CAU = function (t) {
  return String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/`([^`]+)`/g, function (_, c) { return '<code' + (c.length < 15 ? ' class="lien"' : '') + '>' + c + '</code>'; })
    .replace(/\[\[(.+?)\]\]/g, '<span class="but">$1</span>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, c, l) {
      return '<a href="' + l + '"' + (/^https?:/.test(l) ? ' target="_blank" rel="noopener"' : '') + (/\.zip$/.test(l) ? ' download' : '') + '>' + c + '</a>';
    })
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
};
window.CAU.tron = function (t) { return String(t || '').replace(/\[\[|\]\]|\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'); };
