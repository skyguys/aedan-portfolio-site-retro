const BASE_URL = import.meta.env.BASE_URL;

export function getUrl(path: string) {
  
  if (BASE_URL === '/') {
    return `${BASE_URL}${path.replace(/^\/+/, '')}`;
  }
  return `${BASE_URL}${path.replace(/^\/+/, '/')}`;

}