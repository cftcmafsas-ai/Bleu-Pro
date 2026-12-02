(function(){
  function setup(){
    var login='https://mon-univers.rodolphetorrestirado.com/?connexion=1';
    var signup='https://mon-univers.rodolphetorrestirado.com/';
    var access=document.getElementById('acces');
    if(access){
      access.innerHTML='<h2>Votre espace GoPro</h2><p class="sub">Retrouvez vos services et vos outils professionnels dans votre environnement central.</p><div class="box bp-access-card"><p>Un seul compte : celui de Mon Univers.</p><p><a class="btn" href="https://mon-univers.rodolphetorrestirado.com/applications.html">Accéder à GoPro depuis Mon Univers</a></p><p class="sub">Votre accès est piloté par Mon Univers.</p></div>';
    }
    var hero=document.getElementById('accueil');
    if(hero)hero.querySelectorAll('a[href="#acces"]').forEach(function(a){a.href=login;a.textContent='Se connecter à Mon Univers';});
    var app=document.getElementById('app');
    if(app){
      var heading=app.querySelector('h2');if(heading)heading.textContent='GoPro · votre espace professionnel';
      var note=app.querySelector('.box > p.sub');
      if(note)note.textContent='Votre accès et votre compte sont centralisés dans Mon Univers.';
    }
    var toggle=document.getElementById('account-toggle');
    var modal=document.getElementById('account-modal');
    var card=modal?.querySelector('.modal-card');
    if(toggle){toggle.setAttribute('aria-label','Ouvrir Mon espace Ma Gestion Web');toggle.setAttribute('aria-controls','account-modal');}
    if(card){
      card.setAttribute('aria-label','Mon espace Ma Gestion Web');
      var close=card.querySelector('[data-close-account]');
      var title=document.createElement('h2');title.id='bp-espace-title';title.textContent='Mon espace GoPro';
      var intro=document.createElement('p');intro.textContent='Votre espace GoPro et ses accès sont centralisés dans Mon Univers.';
      var help=document.createElement('p');help.textContent='Utilisez votre compte Mon Univers habituel pour accéder à GoPro.';
      var links=document.createElement('div');links.className='bp-portal-links';
      var signIn=document.createElement('a');signIn.className='btn';signIn.href=login;signIn.textContent='Accéder à GoPro depuis Mon Univers';
      var caption=document.createElement('p');caption.textContent='Votre compte est géré dans Mon Univers.';
      var signUp=document.createElement('a');signUp.className='btn bp-signup';signUp.href=signup;signUp.textContent='Gérer mon compte dans Mon Univers';
      links.append(signIn,caption,signUp);
      var note=document.createElement('p');note.className='sub';note.textContent='La création et la connexion de votre compte se font uniquement dans Mon Univers.';
      card.replaceChildren();if(close)card.append(close);card.append(title,intro,help,links,note);
      card.setAttribute('aria-labelledby',title.id);
      if(toggle){
        toggle.addEventListener('click',function(){if(modal.classList.contains('open')){var first=card.querySelector('a');if(first)first.focus();}});
        modal.querySelectorAll('[data-close-account]').forEach(function(b){b.addEventListener('click',function(){toggle.focus();});});
      }
    }
    var style=document.createElement('style');style.id='gopro-gestion-portal';
    style.textContent='.bp-access-card{text-align:center}.bp-portal-links{display:flex;flex-direction:column;gap:12px;margin:24px 0}.bp-portal-links .btn{display:block;text-align:center;font-size:15px;padding:12px 16px}.bp-portal-links p{margin:0;text-align:center;font-size:14px}.bp-portal-links .bp-signup{background:var(--site-soft,var(--p1))!important}.modal-card .sub{font-size:13px;line-height:1.5}.modal-card #bp-espace-title{padding-right:32px}';
    document.head.appendChild(style);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
