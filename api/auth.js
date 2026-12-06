// Bước 1: chuyển người dùng sang GitHub để đăng nhập
module.exports = (req, res) => {
  const state = require('crypto').randomBytes(16).toString('hex');
  res.setHeader('Set-Cookie', `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`);
  const p = new URLSearchParams({ client_id: process.env.GITHUB_CLIENT_ID || '', scope: 'repo,user', state });
  res.redirect(302, 'https://github.com/login/oauth/authorize?' + p);
};
