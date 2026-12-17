(()=>{
const nav=[
 ['index.html','⌂','Home'],
 ['term1.html','📘','Term 1'],
 ['term2.html','📗','Term 2'],
 ['tests-home.html','✎','Practice tests'],
 ['game.html','🎮','Backbench Runner'],
 ['reviews.html','☆','Reviews'],
 ['credits.html','ⓘ','Credits']
];
const current=location.pathname.split('/').pop()||'index.html';

/* Keep the navigation layout working even if an older stylesheet is cached. */
const style=document.createElement('style');
style.textContent=`
 body:not(.runner-page){padding-left:270px!important;margin:0!important;background:#071426!important;color:#e8f1ff!important;font-family:'DM Sans',Arial,sans-serif!important;min-height:100vh}
 .site-sidebar{position:fixed!important;z-index:1000!important;top:0!important;left:0!important;bottom:0!important;width:250px!important;padding:25px 17px!important;background:#061322!important;border-right:1px solid #1b3857!important;display:flex!important;flex-direction:column!important;box-sizing:border-box!important}
 .sidebar-brand{display:block!important;padding:2px 8px 26px!important;color:#edf6ff!important;text-decoration:none!important;font:700 19px 'Space Grotesk',Arial,sans-serif!important}
 .sidebar-label{padding:0 10px 9px!important;color:#6f8baa!important;font-size:10px!important;font-weight:700!important;letter-spacing:1.8px!important;text-transform:uppercase!important}
 .sidebar-nav{display:grid!important;gap:5px!important}
 .sidebar-nav a{display:flex!important;align-items:center!important;gap:12px!important;padding:11px 12px!important;border-radius:11px!important;color:#b8cbe0!important;text-decoration:none!important;font:600 14px 'DM Sans',Arial,sans-serif!important}
 .sidebar-nav a:hover,.sidebar-nav a.active{background:#122e4c!important;color:#fff!important}
 .sidebar-nav a.active{box-shadow:inset 3px 0 #65d5e8!important}
 .sidebar-nav .nav-icon{width:21px!important;text-align:center!important;font-size:17px!important}
 .sidebar-bottom{margin-top:auto!important;padding:15px 11px!important;border-top:1px solid #1b3857!important;color:#7792af!important;font-size:11px!important;line-height:1.6!important}
 .sidebar-toggle{display:none!important;position:fixed!important;z-index:1002!important;top:14px!important;left:14px!important;border:1px solid #31577c!important;border-radius:12px!important;background:#0b2038!important;color:white!important;padding:10px 13px!important;font-size:18px!important}
 .sidebar-shade{display:none!important}
 @media(max-width:800px){
  body:not(.runner-page){padding-left:0!important}
  .site-sidebar{transform:translateX(-105%)!important;transition:transform .25s ease!important;width:275px!important}
  body.sidebar-open .site-sidebar{transform:translateX(0)!important}
  .sidebar-toggle{display:block!important}
  .sidebar-shade{display:block!important;position:fixed!important;inset:0!important;background:#020914a8!important;z-index:999!important;opacity:0!important;pointer-events:none!important;transition:.2s!important}
  body.sidebar-open .sidebar-shade{opacity:1!important;pointer-events:auto!important}
  body.runner-page{padding-left:0!important}
 }
`;
document.head.append(style);

const side=document.createElement('aside');
side.className='site-sidebar';
side.innerHTML='<a class="sidebar-brand" href="index.html">Helping Backbenchers</a><div class="sidebar-label">Your study space</div><nav class="sidebar-nav">'+nav.map(([url,icon,label])=>'<a href="'+url+'" class="'+(current===url?'active':'')+'"><span class="nav-icon">'+icon+'</span><span>'+label+'</span></a>').join('')+'</nav><div class="sidebar-bottom">Made by students, for students.<br>Keep learning. Keep it simple. ✦</div>';
document.body.prepend(side);

const btn=document.createElement('button');
btn.className='sidebar-toggle';
btn.type='button';
btn.setAttribute('aria-label','Open navigation');
btn.textContent='☰';
document.body.append(btn);

const shade=document.createElement('div');
shade.className='sidebar-shade';
document.body.append(shade);

const close=()=>document.body.classList.remove('sidebar-open');
btn.addEventListener('click',()=>document.body.classList.toggle('sidebar-open'));
shade.addEventListener('click',close);
side.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
})();