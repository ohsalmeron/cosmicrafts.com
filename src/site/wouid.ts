// WouID, the account of every World of Unreal game, the way this site uses it. Every page takes it from here.
import { AUTH_HUB_CALLBACK_URL, ID_SERVER_URL, setFetchImpl, wouAuth } from '@worldofunreal/id';

// The identity server only answers pages that it knows, so ours reaches it through this same domain (infra/nginx).
setFetchImpl((url, init) => fetch(String(url).replace(ID_SERVER_URL, '/id'), init));
wouAuth.setDefaultContext('cosmicrafts');

// Back from Google and the others, on the page where the player left. WouID's hub returns their code after the #, where no server sees it.
const back = new URLSearchParams(location.hash.slice(1)), code = back.get('code'), state = back.get('state');
if (code && state) {
  history.replaceState(history.state, '', location.pathname + location.search);
  const provider = sessionStorage.getItem('wou_oauth_provider') ?? '';
  wouAuth.handleOAuthCallback(provider, code, { redirectUri: AUTH_HUB_CALLBACK_URL }, state)
    .catch(() => window.dispatchEvent(new Event('cc:sign-in-failed')));
}

export { wouAuth };
export type { PlayerAccount } from '@worldofunreal/id';
