// The allowlisted destination is authored in each static page, never supplied by a query parameter.
const link = document.getElementById('destination');
const target = new URL(link.href);
if (target.origin === 'https://primisia.com' && target.pathname.startsWith('/digit-duo/legal/')) {
  target.search = location.search;
  target.hash = location.hash;
  link.href = target.href;
  location.replace(target.href);
}
