/* PALETA — para trocar as cores do site, mude só estas linhas */
:root{--bg:#F6FAF4;--fg:#1A2B20;--card:#FFFFFF;--pri:#1F6B3A;--prf:#FFFFFF;--sec:#0E5A6B;--acc:#9A4A07;--mut:#4A5D50;--bd:#C3D3C8}
[data-theme=dark]{--bg:#0F1A13;--fg:#E8F1EA;--card:#17261D;--pri:#6FD08C;--prf:#0F1A13;--sec:#6CC5D6;--acc:#F0A25A;--mut:#A9BEB0;--bd:#2C4034}
[data-contrast=high]{--bg:#000;--fg:#FFF;--card:#000;--pri:#FFE600;--prf:#000;--sec:#7FE8FF;--acc:#FFB347;--mut:#FFF;--bd:#FFF}

*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg);color:var(--fg);line-height:1.6}
a{color:var(--sec)}
:focus-visible{outline:3px solid var(--sec);outline-offset:2px}
.skip{position:absolute;left:-999px;background:var(--pri);color:var(--prf);padding:.6rem 1rem}
.skip:focus{left:0;top:0;z-index:9}

header{display:flex;flex-wrap:wrap;align-items:center;gap:1rem;justify-content:space-between;padding:.8rem 1.2rem;background:var(--card);border-bottom:2px solid var(--bd);position:sticky;top:0;z-index:5}
.logo{font-size:1.3rem;color:var(--pri)}
nav{display:flex;gap:1.2rem}
nav a{padding:.5rem 0;font-weight:600}
.tools,.panel{display:flex;flex-wrap:wrap;gap:.5rem}
.panel{padding:.8rem 1.2rem;background:var(--card);border-bottom:2px solid var(--bd)}
.panel[hidden]{display:none}

button,.btn{min-height:44px;padding:.5rem 1rem;border:2px solid var(--pri);border-radius:8px;background:var(--card);color:var(--fg);font:inherit;font-weight:600;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
.btn,button[aria-pressed=true],[role=tab][aria-selected=true]{background:var(--pri);color:var(--prf)}

main{max-width:1000px;margin:auto;padding:0 1.2rem}
section{margin:2.5rem 0}
h1{font-size:2.2rem;line-height:1.2;margin:0 0 .5rem;color:var(--pri)}
h2{color:var(--pri)}
.hero{padding:2rem;background:var(--card);border:2px solid var(--bd);border-radius:16px}

.car{position:relative;background:var(--card);border:2px solid var(--bd);border-radius:16px;overflow:hidden}
.slide{display:none;margin:0}.slide.on{display:block}
.slide img{width:100%;height:260px;object-fit:cover;display:block}
figcaption{padding:1rem 1.5rem 2.5rem}
figcaption h2{margin:.2rem 0}
.nav{position:absolute;top:100px;font-size:1.6rem;padding:.2rem .9rem}
.prev{left:.6rem}.next{right:.6rem}
.cnt{position:absolute;right:1rem;bottom:.4rem;margin:0;color:var(--mut)}

label{display:block;margin:.8rem 0 .2rem;font-weight:600}
input,select,textarea{width:100%;max-width:520px;padding:.6rem;font:inherit;color:var(--fg);background:var(--card);border:2px solid var(--mut);border-radius:8px}
[role=tablist]{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem}
.card{background:var(--card);border:2px solid var(--bd);border-radius:12px;padding:1.2rem}
.card h3{margin:.4rem 0}
.tag{color:var(--acc);font-weight:700;font-size:.9rem;text-transform:uppercase;letter-spacing:.05em}
#cmsg,#lerr{color:var(--acc);font-weight:600}

dialog{border:2px solid var(--pri);border-radius:12px;background:var(--card);color:var(--fg);max-width:420px;width:90%}
dialog::backdrop{background:rgba(0,0,0,.6)}
footer{margin-top:3rem;padding:1.5rem 1.2rem;text-align:center;background:var(--card);border-top:2px solid var(--bd)}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}

/* ===== NOVO: textos, modais grandes e efeito de hover ===== */
html{scroll-padding-top:5rem}
[hidden]{display:none!important}
nav{flex-wrap:wrap}
.lead{font-size:1.15rem}
.hero .btn{margin:.4rem .6rem .4rem 0}
.btn.alt{background:var(--card);color:var(--fg)}
#btnLogin,#btnCad{padding:.6rem 1.6rem;font-size:1.05rem}
.card,.hero,button,.btn{transition:border-color .2s,box-shadow .2s,transform .2s}
.card:hover,.card:focus-within,.hero:hover{border-color:var(--pri);box-shadow:0 0 0 2px var(--pri),0 0 22px color-mix(in srgb,var(--pri) 60%,transparent)}
.card:hover{transform:translateY(-4px)}
button:hover,.btn:hover{border-color:var(--sec);box-shadow:0 0 12px color-mix(in srgb,var(--sec) 60%,transparent)}
dialog{width:min(92vw,520px);max-width:none;padding:2.5rem 2.2rem;min-height:min(85vh,600px)}
dialog[open]{display:flex;flex-direction:column}
dialog form{flex:1;display:flex;flex-direction:column}
dialog h2{font-size:2rem;margin:0}
.sub{margin:.2rem 0 1rem;color:var(--mut)}
dialog input{max-width:none;padding:.9rem;font-size:1.1rem}
dialog button{width:100%;min-height:54px;justify-content:center;font-size:1.1rem;margin-top:.6rem}
.troca{text-align:center;margin-top:auto;padding-top:1rem}
dialog .link{width:auto;display:inline;min-height:44px;border:0;background:none;color:var(--sec);text-decoration:underline;margin:0;padding:0 .3rem;box-shadow:none}
@media (prefers-reduced-motion:reduce){.card,.hero,button,.btn{transition:none}.card:hover{transform:none}}
