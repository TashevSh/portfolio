export function shell(title: string, body: string) {
  return new Response(
    `<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="color-scheme" content="dark"><title>${title} · tashev.uz</title>
${body}</body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

export function loginPage(message = "") {
  return shell(
    "Вход",
    `<style>
    *{box-sizing:border-box}body{margin:0;min-height:100svh;background:#0b0b0d;color:#f5f5f6;font:16px -apple-system,BlinkMacSystemFont,Arial,sans-serif;display:grid;place-items:center}
    main{width:min(360px,86vw);padding:36px 0}header{display:flex;align-items:center;gap:14px;font-weight:600;letter-spacing:-.03em}
    b{font:bold 38px monospace;letter-spacing:-.12em;background:linear-gradient(165deg,#fafafa,#94969e 59%,white);color:transparent;background-clip:text}
    h1{font-size:40px;letter-spacing:-.06em;margin:56px 0 28px}label,p,a{font-size:15px;color:#ababaf}
    input,button{display:block;text-align:center;width:100%;height:58px;border-radius:13px;margin-top:12px}
    input{border:1px solid #414145;background:#19191d;letter-spacing:.55em;padding-left:.55em;font-size:28px}
    button{color:#111114;background:linear-gradient(168deg,#fff,#cecfd2 55%,#fafafa 90%);font-family:inherit;font-size:16px;font-weight:600;cursor:pointer;border:0;margin:20px 0 38px}
    input:focus-visible,button:focus-visible{outline:2px solid #b7c4ff;outline-offset:4px}
    a{text-decoration:none}a:hover{color:white}p{color:#ffae9a;line-height:1.45}
    </style></head><body><main><header><b aria-hidden="true">&gt;_</b> tashev.uz</header>
    <h1>Вход в редактор</h1><form method="post" action="/admin/login">
    <label for="pin">PIN-код</label>
    <input name="pin" id="pin" type="password" required autocomplete="current-password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autofocus>
    ${message ? '<p role="alert">' + message + "</p>" : ""}<button>Войти</button></form>
    <a href="/">← Вернуться на сайт</a></main>`,
  );
}

export function editorPage() {
  return shell(
    "Редактор",
    `<link rel="stylesheet" href="/admin/editor.css"></head>
    <body><div id="editor">Загрузка…</div><script src="/admin/editor.js" defer></script>`,
  );
}
