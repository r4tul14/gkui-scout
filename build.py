#!/usr/bin/env python3
"""GKUI single-file preview builder (v3).
Bundles js/{app,admin,member}.js + css with esbuild (es2017, minified),
inlines everything + logo/favicon/icon-192 data URIs into single-file previews.
Outputs: preview.html, admin-preview.html, portal-preview.html,
GKUI-Scout-Website-Preview-v3.html, GKUI-Admin-Preview-v3.html,
GKUI-Scout-Portal-Preview-v3.html (+ root copy + zip refresh).
"""
import base64, re, subprocess, sys, os

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)
TMP = "/tmp/gkui_build"
os.makedirs(TMP, exist_ok=True)

def sh(cmd):
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr)
        sys.exit(f"FAILED: {cmd}")
    return r.stdout

# 1) bundle JS (es2017 for old Android WebView / Chrome compatibility)
bundles = {}
for name in ("app", "admin", "member"):
    out = f"{TMP}/{name}.js"
    sh(f"npx esbuild js/{name}.js --bundle --format=esm --minify --target=es2017 --outfile={out}")
    bundles[name] = open(out).read()
    # inline-module safety: nothing may close the host <script> tag
    bundles[name] = bundles[name].replace("</script", "<\\/script")
    bad = [p for p in ("?.", "??") if p in bundles[name]]
    if bad:
        sys.exit(f"es2017 violation in {name}.js: {bad}")

# 2) minify CSS
css_min = sh("npx esbuild css/style.css --minify --outfile=/tmp/gkui_build/style.min.css && cat /tmp/gkui_build/style.min.css")

# 3) data URIs for static assets (both quote styles)
def datauri(path, mime):
    return "data:" + mime + ";base64," + base64.b64encode(open(os.path.join(ROOT, path), "rb").read()).decode()

assets = {
    "assets/logo.png": datauri("assets/logo.png", "image/png"),
    "assets/favicon.png": datauri("assets/favicon.png", "image/png"),
    "assets/icon-192.png": datauri("assets/icon-192.png", "image/png"),
}

def inline(html, js_name):
    # CSS
    html = re.sub(r'<link rel="stylesheet" href="css/style.css">',
                  lambda m: "<style>" + css_min + "</style>", html)
    # JS bundle (keep type=module)
    html = re.sub(r'<script type="module" src="js/' + js_name + r'\.js"></script>',
                  lambda m: '<script type="module">' + bundles[js_name] + "</script>", html)
    # remaining module refs must be gone
    if re.search(r'src="js/[a-z-]+\.js"', html):
        sys.exit(f"unreplaced js reference remains in {js_name} build")
    # assets → data URIs (single and double quotes)
    for path, uri in assets.items():
        html = html.replace('"' + path + '"', '"' + uri + '"').replace("'" + path + "'", "'" + uri + "'")
    return html

jobs = [("index.html", "app", "preview.html"),
        ("admin.html", "admin", "admin-preview.html"),
        ("portal.html", "member", "portal-preview.html")]

import re as _re
_adm_html = open("admin.html").read()
_m = _re.search(r'(  <div class="modal" id="modal">.*?)\n  <script', _adm_html, _re.S)
assert _m, "admin static shell not found"
ADMIN_SHELL = _m.group(1)

SWITCH_CSS = "<style>body.gkui-appmode>:not(#root):not(#gkui-adm-shell-mount):not(script):not(style):not(template):not(link){display:none!important}</style>"
SWITCH_JS = '\n(function(){\n  function mount(which){\n    document.body.classList.add(\'gkui-appmode\');\n    var r=document.getElementById(\'root\'); if(r) r.remove();\n    var sh=document.getElementById(\'gkui-adm-shell-mount\'); if(sh) sh.remove();\n    r=document.createElement(\'div\'); r.id=\'root\';\n    r.innerHTML=\'<div class="loader"><div class="spin"></div><span>Loading...</span></div>\';\n    document.body.appendChild(r);\n    if(which===\'admin\'){\n      var t=document.getElementById(\'gkui-admin-shell\');\n      var w=document.createElement(\'div\'); w.id=\'gkui-adm-shell-mount\';\n      while(t.content && t.content.firstChild) w.appendChild(t.content.firstChild);\n      document.body.appendChild(w);\n      document.body.classList.add(\'adm-body\');\n    }\n    var src=document.getElementById(\'bundle-\'+which).textContent;\n    var s=document.createElement(\'script\'); s.type=\'module\'; s.textContent=src;\n    document.body.appendChild(s);\n  }\n  document.addEventListener(\'click\',function(e){\n    var a=e.target&&e.target.closest?e.target.closest(\'a[href]\'):null; if(!a) return;\n    var h=a.getAttribute(\'href\')||\'\';\n    if(h.indexOf(\'portal.html\')===0){ e.preventDefault(); mount(\'member\'); }\n    else if(h.indexOf(\'admin.html\')===0){ e.preventDefault(); mount(\'admin\'); }\n    else if(h.indexOf(\'index.html\')===0){\n      e.preventDefault();\n      var i=h.indexOf(\'#\');\n      try{ location.hash=i>=0?h.slice(i):\'\'; }catch(err){}\n      location.reload();\n    }\n  },true);\n})();\n'
GUIDE_JS = '\n(function(){\n  document.addEventListener(\'click\',function(e){\n    var a=e.target&&e.target.closest?e.target.closest(\'a[href]\'):null; if(!a) return;\n    var h=a.getAttribute(\'href\')||\'\';\n    if(!/^(portal|admin|index)\\.html/.test(h)) return;\n    e.preventDefault();\n    var m=document.createElement(\'div\');\n    m.style.cssText=\'position:fixed;inset:0;z-index:99999;background:rgba(3,20,10,.96);display:grid;place-items:center;padding:18px\';\n    m.innerHTML=\'<div style="max-width:480px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);border-radius:20px;padding:26px;color:#eaf3ee;text-align:center;font:600 14px/1.8 system-ui,sans-serif">\'\n     +\'<div style="font-size:2rem">🔗</div>\'\n     +\'<h2 style="margin:8px 0;color:#fff;font-size:1.1rem">এটি একটি single-file ডেমো</h2>\'\n     +\'<p style="color:#c9dccf;margin:0 0 14px">অন্য পাতাগুলো আলাদা ফাইলে আছে — পুরো সাইট এক ফাইলে দেখতে <b style="color:#8fe0a8">GKUI-Scout-Website-Preview-v3.html</b> খুলুন (সেখানে লগইন/অ্যাডমিন লিংক এই ফাইলের ভেতরেই কাজ করে)।</p>\'\n     +\'<button onclick="this.closest(\\\'div\\\').parentElement.remove()" style="background:#18a838;color:#fff;border:0;padding:10px 22px;border-radius:12px;font-weight:700;cursor:pointer">বুঝেছি / OK</button></div>\';\n    document.body.appendChild(m);\n  },true);\n})();\n'

for src, js_name, out in jobs:
    html = open(src).read()
    built = inline(html, js_name)
    extra = ""
    if js_name == "app":
        extra = ('<template id="gkui-admin-shell">' + ADMIN_SHELL + "</template>"
                 + '<script type="application/x-gkui-bundle" id="bundle-member">' + bundles["member"] + "</script>"
                 + '<script type="application/x-gkui-bundle" id="bundle-admin">' + bundles["admin"] + "</script>"
                 + SWITCH_CSS + "<script>" + SWITCH_JS + "</script>")
    else:
        extra = "<script>" + GUIDE_JS + "</script>"
    built = built.replace("</body>", extra + "\n</body>")
    # 2nd asset pass — embedded bundles (bundle-member/bundle-admin, admin shell) were
    # added after the first pass, so their "assets/*.png" refs still need data URIs
    # (without this, the logo breaks when the file is opened away from the assets/ folder)
    for path, uri in assets.items():
        built = built.replace('"' + path + '"', '"' + uri + '"').replace("'" + path + "'", "'" + uri + "'")
    open(out, "w").write(built)
    print(f"{out}: {len(built)//1024} KB")

# 4) versioned names (avoid stale-download confusion)
import shutil
shutil.copy("preview.html", "GKUI-Scout-Website-Preview-v3.html")
shutil.copy("admin-preview.html", "GKUI-Admin-Preview-v3.html")
shutil.copy("portal-preview.html", "GKUI-Scout-Portal-Preview-v3.html")
shutil.copy("preview.html", "/home/user/GKUI-Scout-Website-Preview.html")
print("v3 copies + root copy done")

# 5) refresh zip (project files, previews excluded to keep it lean like v2 zip? keep same recipe: full project)
sh("rm -f /home/user/gkui-scout-unit.zip && zip -rq /home/user/gkui-scout-unit.zip . -x 'preview.html' -x 'admin-preview.html' -x 'portal-preview.html' -x 'GKUI-*Preview*.html' && ls -la /home/user/gkui-scout-unit.zip")
print("zip refreshed")
