// Blomar Desk chat widget. Add to the store theme (layout/theme.liquid, before </body>):
// <script src="https://YOUR-DESK-URL/widget.js" defer></script>
(function () {
  if (window.__blomarDesk) return; window.__blomarDesk = true;
  var URL_ = '__DESK_URL__', KEY = 'blomar_desk_chat', token = null, poll = null;
  try { token = localStorage.getItem(KEY); } catch (e) {}
  var css = '#bd-btn{position:fixed;right:20px;bottom:20px;width:56px;height:56px;border-radius:50%;background:#EE7B3A;border:0;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer;z-index:2147483000;display:flex;align-items:center;justify-content:center}' +
    '#bd-box{position:fixed;right:20px;bottom:88px;width:340px;max-width:calc(100vw - 32px);height:460px;max-height:calc(100vh - 120px);background:#fff;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.25);z-index:2147483000;display:none;flex-direction:column;overflow:hidden;font:14px/1.45 -apple-system,Segoe UI,Roboto,sans-serif;color:#1c1c1c}' +
    '#bd-box.open{display:flex}#bd-head{background:#1c1c1c;color:#fff;padding:14px 16px;font-weight:600}#bd-head small{display:block;font-weight:400;opacity:.7}' +
    '#bd-msgs{flex:1;overflow:auto;padding:12px;background:#f6f6f6}.bd-m{max-width:80%;padding:8px 11px;border-radius:12px;margin:4px 0;white-space:pre-wrap}.bd-in{background:#EE7B3A;color:#fff;margin-left:auto}.bd-out{background:#fff;border:1px solid #e5e5e5}' +
    '#bd-form{display:flex;flex-direction:column;gap:8px;padding:12px;border-top:1px solid #eee}#bd-form input,#bd-form textarea{font:inherit;padding:9px 10px;border:1px solid #ddd;border-radius:8px}#bd-form button{background:#1c1c1c;color:#fff;border:0;border-radius:8px;padding:10px;font-weight:600;cursor:pointer}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var btn = document.createElement('button'); btn.id = 'bd-btn'; btn.setAttribute('aria-label', 'Chat with us');
  btn.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  var box = document.createElement('div'); box.id = 'bd-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Chat');
  box.innerHTML = '<div id="bd-head">Chat with us<small>We usually reply in a few minutes</small></div><div id="bd-msgs" aria-live="polite"></div><form id="bd-form"></form>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var msgs = box.querySelector('#bd-msgs'), form = box.querySelector('#bd-form');
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function render(v) {
    msgs.innerHTML = (v.messages || []).map(function (m) { return '<div class="bd-m ' + (m.direction === 'in' ? 'bd-in' : 'bd-out') + '">' + esc(m.body) + '</div>'; }).join('') ||
      '<div class="bd-m bd-out">Hi! How can we help?</div>';
    msgs.scrollTop = msgs.scrollHeight;
  }
  function req(path, body) {
    return fetch(URL_ + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}).then(function (r) { return r.json(); });
  }
  function startForm() {
    form.innerHTML = '<input name="name" placeholder="Your name" autocomplete="name"><input name="email" type="email" required placeholder="Email (for the reply)" autocomplete="email"><textarea name="message" required rows="3" placeholder="How can we help?"></textarea><button>Start chat</button>';
  }
  function chatForm() { form.innerHTML = '<textarea name="message" required rows="2" placeholder="Type a message"></textarea><button>Send</button>'; }
  function load() { if (token) req('/chat/' + token).then(function (v) { if (v.error) { token = null; startForm(); render({}); } else render(v); }); }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var d = Object.fromEntries(new FormData(form)); form.querySelector('button').disabled = true;
    (token ? req('/chat/' + token, { message: d.message }) : req('/chat/start', d)).then(function (v) {
      if (v.error) { alert(v.error); form.querySelector('button').disabled = false; return; }
      token = v.token; try { localStorage.setItem(KEY, token); } catch (e) {}
      chatForm(); render(v);
    });
  });
  btn.addEventListener('click', function () {
    var open = box.classList.toggle('open');
    if (open) { token ? (chatForm(), load()) : (startForm(), render({})); poll = setInterval(load, 4000); }
    else clearInterval(poll);
  });
})();
