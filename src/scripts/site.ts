import { translator } from '../i18n/ui';
const t = translator(document.documentElement.lang === 'en' ? 'en' : 'zh');
const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
const mobileNav = document.querySelector<HTMLElement>('#mobile-nav');

function setMenu(open: boolean) {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', t(open ? '关闭导航菜单' : '打开导航菜单'));
  mobileNav.hidden = !open;
}
menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenu(false); menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (event.target instanceof Node && !document.querySelector('.site-header')?.contains(event.target)) setMenu(false);
});
window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) setMenu(false); });

const filterButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const cards = [...document.querySelectorAll<HTMLElement>('.work-card')];
const emptyState = document.querySelector<HTMLElement>('#empty-state');
const filterStatus = document.querySelector<HTMLElement>('#filter-status');

function filterContent(filter: string) {
  let count = 0;
  cards.forEach(card => {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.hidden = !visible;
    if (visible) count++;
  });
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  const emptyCopy: Record<string, [string, string]> = {
    all: [t('新的探索，正在路上。'), t('更多作品与记录，会陆续在这里分享。')],
    project: [t('新的想法，正在成形。'), t('作品整理后，会在这里与你分享。')],
    paper: [t('研究还在继续。'), t('论文整理后，会在这里与你分享。')],
    writing: [t('思考，值得慢慢记录。'), t('新的文章会陆续在这里分享。')],
  };
  const [heading, description] = emptyCopy[filter] || emptyCopy.all;
  if (emptyState) {
    emptyState.hidden = count !== 0;
    const h3 = emptyState.querySelector('h3');
    const paragraph = emptyState.querySelector('p');
    if (h3) h3.textContent = heading;
    if (paragraph) paragraph.textContent = description;
  }
  if (filterStatus) filterStatus.textContent = count ? t('已显示 {count} 项内容').replace('{count}', String(count)) : description;
}
filterButtons.forEach(button => button.addEventListener('click', () => filterContent(button.dataset.filter || 'all')));
document.querySelector('#show-all')?.addEventListener('click', () => {
  filterContent('all'); filterButtons[0]?.focus({ preventScroll: true });
});

const copyButton = document.querySelector<HTMLButtonElement>('#copy-email');
const copyStatus = document.querySelector<HTMLElement>('#copy-status');
copyButton?.addEventListener('click', async () => {
  const email = copyButton.dataset.email || '';
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const input = document.createElement('textarea');
      input.value = email; input.setAttribute('readonly', '');
      input.style.position = 'fixed'; input.style.opacity = '0';
      document.body.append(input); input.select();
      const copied = document.execCommand('copy'); input.remove();
      if (!copied) throw new Error('Clipboard unavailable');
    }
    if (copyStatus) copyStatus.textContent = t('邮箱已复制，期待你的来信。');
    copyButton.classList.add('copied');
    copyButton.setAttribute('aria-label', t('邮箱已复制，再次复制邮箱地址'));
  } catch {
    if (copyStatus) copyStatus.textContent = t('暂时无法复制，请直接选中邮箱地址，或点击邮箱发送邮件。');
  }
});

// Content stays visible without JavaScript, or when reduced motion is requested.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed'); observer.unobserve(entry.target);
      }
    });
  }, { threshold: .06 });
  document.querySelectorAll('.section-heading, .about-heading, .experience-card, .education-item').forEach(el => {
    el.classList.add('will-reveal'); observer.observe(el);
  });
}

const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.desktop-nav a')];
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -60% 0px' });
  document.querySelectorAll('#work, #about, #journey').forEach(el => navObserver.observe(el));
}
