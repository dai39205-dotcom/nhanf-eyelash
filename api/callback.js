// Bước 2: GitHub gọi về đây, đổi code lấy token rồi trả cho trang /admin
module.exports = async (req, res) => {
  const { code, state } = req.query;
  const m = (req.headers.cookie || '').match(/oauth_state=([a-f0-9]+)/);
  let status, payload;
  try {
    if (!code || !state || !m || m[1] !== state) throw new Error('Phiên đăng nhập không hợp lệ, hãy thử lại.');
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code })
    });
    const d = await r.json();
    if (!d.access_token) throw new Error(d.error_description || 'Không lấy được token từ GitHub.');
    status = 'success'; payload = { token: d.access_token, provider: 'github' };
  } catch (e) { status = 'error'; payload = { message: e.message }; }
  const msg = 'authorization:github:' + status + ':' + JSON.stringify(payload);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Set-Cookie', 'oauth_state=; Max-Age=0; Path=/');
  res.send('<!doctype html><html><body><script>(function(){var m=' + JSON.stringify(msg).replace(/</g, '\\u003c') +
    ';function r(e){window.opener.postMessage(m,e.origin);window.removeEventListener("message",r,false)}' +
    'window.addEventListener("message",r,false);window.opener.postMessage("authorizing:github","*")})();</script></body></html>');
};
