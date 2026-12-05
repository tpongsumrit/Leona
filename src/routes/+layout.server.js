export function load({ url }) {
  return { section: url.pathname.split('/')[1] };
}
