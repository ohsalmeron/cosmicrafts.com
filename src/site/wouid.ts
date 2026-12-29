// WouID, the account of every World of Unreal game, the way this site uses it. Every page takes it from here.
import { ID_SERVER_URL, setFetchImpl, wouAuth } from '@worldofunreal/id';

// The identity server only answers pages that it knows, so ours reaches it through this same domain (infra/nginx).
setFetchImpl((url, init) => fetch(String(url).replace(ID_SERVER_URL, '/id'), init));
wouAuth.setDefaultContext('cosmicrafts');

// Back from Google and the others: the session comes after the #, where no server sees it.
const back = new URLSearchParams(location.hash.slice(1)), token = back.get('session_token');
if (token) {
  history.replaceState(history.state, '', location.pathname + location.search);
  try { wouAuth.setSession(token, JSON.parse(back.get('account') ?? '')); } catch { /* what came is not a session */ }
}

export { wouAuth };
export type { PlayerAccount } from '@worldofunreal/id';
