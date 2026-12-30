DKD.avatar=(name=DKD.state.profile.name,large=false,color)=>{const friend=DKD.friends?.find(item=>item.name===name);const initials=DKD.escape(name.substring(0,2).toUpperCase());const photo=friend?.photo||(name===DKD.state.profile.name?DKD.state.profile.photo:'');return `<span class="avatar ${large?'large':''}" style="${color?'background:linear-gradient(145deg,'+color+',#22334b)':''}">${initials}${photo?`<img src="${photo}" alt="${DKD.escape(name)} profile photo" decoding="async" onerror="this.remove()">`:''}</span>`;};
DKD.homeSelection = 'drabornsurvival';
DKD.homeTab = 'Games';
DKD.editWidgets = false;
DKD.homeItems = () => DKD.state.installed.map(DKD.game).filter(Boolean).sort(DKD.byFeatured);
DKD.consoleMark = () => `<svg class="dkd-mark" viewBox="0 0 62 41" fill="currentColor" aria-hidden="true">
  <path d="M0 3h20l8 8h-15zM8 15h13l10 10 9-10h12L31 39zM62 3H41l-8 8h15z"/>
  <path d="M23 3h13l-5 5zM24 13h14l-7 8z" fill="#80deff"/>
</svg>`;
document.addEventListener('fullscreenchange', () => {
  document.querySelectorAll('.dkd-mobile-fullscreen').forEach(button => {
    button.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
  });
});
DKD.topbar = () => `<header class="dkd-mast">
  <button class="dkd-signature" data-action="home" aria-label="DraBornPS Home">
    ${DKD.consoleMark()}<span>DraBorn<b>PS</b></span><small>v${document.documentElement.dataset.dkdVersion}</small>
  </button>
  <nav class="dkd-tabs" aria-label="Home sections">
    ${['Games','Projects','Media'].map(tab=>`<button data-action="home-tab" data-id="${tab}" ${DKD.homeTab===tab?'class="active" aria-current="page"':''}>${tab}</button>`).join('')}
    <a class="dkd-support-tab" href="/Support/">Support</a>
  </nav>
  <div class="dkd-tools">
    ${document.fullscreenEnabled ? `<button class="dkd-mobile-fullscreen" data-action="fullscreen" aria-label="Tam ekran" aria-pressed="${Boolean(document.fullscreenElement)}" title="Tam ekran">${DKD.icon('resize')}</button>` : ''}
    <button data-action="search" aria-label="Search">${DKD.icon('search')}</button>
    <button class="dkd-hub-link" data-action="welcome" aria-label="Welcome Hub">${DKD.icon('welcome')}</button>
    <button data-action="settings" aria-label="Settings">${DKD.icon('settings')}</button>
    <button data-action="profile" aria-label="Profile">${DKD.avatar()}</button>
    <time class="clock"></time>
  </div>
</header>`;
DKD.gameLogo = game => {
  const id = game.id;
  if (game.title.startsWith('DraBorn')) {
    return `<span class="dkd-series-name">DraBorn</span><strong>${DKD.escape(game.title.slice('DraBorn'.length))}</strong>`;
  }
  if (id==='shift-error') return 'SHIFT<em>//</em>ERROR';
  return DKD.escape(game.title);
};
DKD.frontView = (games,game) => {
  const index = games.indexOf(game);
  const liked = DKD.state.wishlist.includes(game.id);
  const count = number => String(number).padStart(2,'0');
  return `<div class="dkd-front" data-game="${game.id}">
    <div class="dkd-scene" aria-hidden="true">
      <img src="${DKD.art(game.id)}" fetchpriority="high" alt="">
    </div>
    ${DKD.topbar()}
    <section class="dkd-spotlight" aria-label="Featured game">
      <div class="dkd-copy" aria-live="polite" aria-atomic="true">
        <h1 class="dkd-wordmark" lang="en" aria-label="${game.title}">${DKD.gameLogo(game)}</h1>
        <div class="dkd-meta">
          <span>${DKD.icon('controller')} ${game.tag}</span><i></i>
          <span>${DKD.icon(game.multiplayer?'friends':'profile')} ${game.multiplayer?'Multiplayer':'Single player'}</span>
        </div>
        <p>${DKD.escape(game.description)}</p>
        <div class="dkd-launch-row">
          <button class="dkd-launch" data-action="launch" data-id="${game.id}">${DKD.icon('play')} Play Game</button>
          <button class="dkd-round dkd-like" data-action="home-like" data-id="${game.id}" title="Wishlist" aria-label="${liked?'Remove from':'Add to'} wishlist" aria-pressed="${liked}">${DKD.icon('heart')}</button>
          <button class="dkd-round" data-action="product" data-id="${game.id}" title="Game details" aria-label="Game details">${DKD.icon('more')}</button>
        </div>
      </div>
    </section>
    <section class="dkd-shelf" aria-label="My Games">
      <div class="dkd-shelf-header">
        <h2>My Games</h2>
        <div class="dkd-steps">
          <span class="dkd-index"><b>${count(index+1)}</b> / ${count(games.length)}</span>
          <button data-action="cycle" data-id="-1" aria-label="Previous game">${DKD.icon('back')}</button>
          <button data-action="cycle" data-id="1" aria-label="Next game">${DKD.icon('arrow')}</button>
        </div>
      </div>
      <nav class="game-rail dkd-covers" aria-label="Games and apps">
        ${games.map(item=>`<button class="game-tile ${item===game?'selected':''}" data-action="select-home" data-id="${item.id}" aria-label="${item.title}" aria-pressed="${item===game}">
          <img src="${DKD.art(item.id)}" alt="" decoding="async">
          <span class="dkd-cover-name" lang="en">${DKD.gameLogo(item)}</span>
        </button>`).join('')}
      </nav>
    </section>
  </div>`;
};
DKD.frontFooter = () => `<nav class="dkd-shortcuts" aria-label="Console shortcuts">
  <button data-action="store">${DKD.icon('store')} Store</button>
  <button data-action="library">${DKD.icon('library')} Library</button>
  <button data-action="welcome">${DKD.icon('welcome')} Welcome Hub</button>
  <button data-action="control-center">${DKD.icon('ps')} Control Center <kbd>F1</kbd></button>
  <button class="dkd-version" data-action="about">v${document.documentElement.dataset.dkdVersion}</button>
  <button data-action="fullscreen" aria-label="Full screen">${DKD.icon('resize')}</button>
</nav>`;
// Preserve the selected tile and horizontal position across keyboard and touch updates.
DKD.renderHome = () => {
  const previous = document.activeElement?.dataset || {};
  const previousRail = DKD.screen.querySelector('.dkd-covers,.project-rail');
  const scroll = previousRail?.scrollLeft || 0;
  const games = DKD.homeItems();
  const game = games.find(item=>item.id===DKD.homeSelection) || games[0];
  if (!game && DKD.homeTab==='Games') DKD.homeTab='Welcome';
  if (game) DKD.homeSelection = game.id;
  const front = DKD.homeTab==='Games';
  const content = front ? DKD.frontView(games,game)
    : DKD.topbar() + (DKD.homeTab==='Projects' ? DKD.projectsView()
    : DKD.homeTab==='Welcome' ? `<div class="home-body dkd-welcome">${DKD.welcomeView()}</div>` : DKD.mediaView());
  DKD.screen.innerHTML = content;
  if (front && history.state?.dkdps && history.state.route==='home' && history.state.dkdGame!==game.id) {
    try {history.replaceState({...history.state,dkdGame:game.id},'',location.href);} catch {}
  }
  DKD.setWallpaper(DKD.homeTab==='Welcome' ? DKD.state.wallpaper : 'default');
  DKD.clock();
  const rail = DKD.screen.querySelector('.dkd-covers,.project-rail');
  if (rail) {
    if (rail.className===previousRail?.className) rail.scrollLeft=scroll;
    const selected=rail.querySelector('.selected');
    if (selected) {
      const gutter=12, left=selected.offsetLeft, right=left+selected.offsetWidth;
      if (left < rail.scrollLeft+gutter) rail.scrollLeft=left-gutter;
      else if (right > rail.scrollLeft+rail.clientWidth-gutter) rail.scrollLeft=right-rail.clientWidth+gutter;
    }
  }
  if (['home-tab','project-select','select-home','cycle'].includes(previous.action)) {
    const current = [...DKD.screen.querySelectorAll('[data-action]')].find(button=>
      button.dataset.action===previous.action && button.dataset.id===previous.id && !button.classList.contains('dkd-signature'));
    current?.focus({preventScroll:true});
  }
  if (front) {
    const hero = DKD.screen.querySelector('.dkd-spotlight');
    let start;
    hero.addEventListener('touchstart',event=>{start=event.touches.length===1?event.touches[0]:null;},{passive:true});
    hero.addEventListener('touchend',event=>{
      if(!start || event.touches.length) return;
      const dx=event.changedTouches[0].clientX-start.clientX, dy=event.changedTouches[0].clientY-start.clientY;
      if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5) DKD.dispatch('cycle',dx>0?-1:1);
      start=null;
    },{passive:true});
  }
  if (DKD.editWidgets && DKD.homeTab==='Welcome') DKD.bindWidgetDrag();
  DKD.footer();
};
DKD.welcomeView=()=>`<div class="welcome-heading"><div class="dkd-brand-copy"><h1>DrabornEagle</h1></div><div class="welcome-actions">${DKD.editWidgets?`<button class="pill" data-action="add-widgets">${DKD.icon('plus')} Add widgets</button>`:''}<button class="pill" data-action="wallpaper">${DKD.icon('image')} Change background</button><button class="pill" data-action="edit-widgets">${DKD.icon(DKD.editWidgets?'check':'edit')} ${DKD.editWidgets?'Done':'Edit widgets'}</button></div></div><section class="widgets ${DKD.editWidgets?'editing':''}" aria-label="Welcome widgets">${DKD.state.widgets.map(widget=>DKD.widget(widget)).join('')}</section>`;
DKD.widget=widget=>{
 const titles={friends:'Online Friends',battery:'Accessories',headset:'Accessories',storage:'Console Storage',trophies:'Trophies',wishlist:'Wishlist',store:'PlayStation Store'};
 const icons={friends:'friends',battery:'controller',headset:'headphones',storage:'storage',trophies:'trophy',wishlist:'heart',store:'store'};
 const actions={friends:'friends',battery:'accessories',headset:'accessories',storage:'storage',trophies:'trophies',wishlist:'wishlist',store:'store'};
 const used=DKD.state.installed.reduce((sum,id)=>sum+DKD.game(id).size,0);
 let body='';
 if(widget.id==='friends')body=`<div class="friend-avatars">${DKD.friends.map(friend=>DKD.avatar(friend.name,false,friend.color)).join('')}<span class="friend-summary">${DKD.friends.length} online</span></div><div class="widget-detail">See what your friends are playing</div>`;
 if(widget.id==='battery')body='<div class="battery-meter"><span></span><span></span><span></span></div><div class="widget-detail">DualSense™<br>Fully charged</div>';
 if(widget.id==='headset')body=`<div class="headset-meter">${DKD.icon('headphones')}</div><div class="widget-detail">PULSE Elite™<br>Connected · 86%</div>`;
 if(widget.id==='storage')body=`<div class="storage-stats"><span class="widget-big">${(667-used).toFixed(1)}</span><small>GB available</small></div><div class="progress"><span style="width:${Math.max(5,used/667*100)}%"></span></div><div class="widget-detail">${used.toFixed(1)} GB used of 667 GB</div>`;
 if(widget.id==='trophies')body=`<div class="trophy-display">${DKD.icon('trophy')}<span class="widget-big">${DKD.state.trophies.length}</span></div><div class="widget-detail">Your collection</div>`;
 if(widget.id==='wishlist'){const wished=DKD.game(DKD.state.wishlist[0]);body=wished?`<div class="row"><img src="${DKD.art(wished.id)}" alt=""><div><div class="small">${wished.title}</div><div class="widget-detail">${DKD.price(wished.price)} <span class="gold"> · On sale</span></div></div></div>`:'<span class="widget-detail">Save the games you love.</span>';}
 if(widget.id==='store')body='<h3>Find your next adventure.</h3><div class="widget-detail">Discover new worlds, great games and this week’s offers. <span style="margin-left:15px">›</span></div>';
 return `<article class="widget ${widget.id}" data-widget="${widget.id}" draggable="${DKD.editWidgets}" style="--span:${widget.size}">${DKD.editWidgets?`<div class="widget-edit-tools"><button data-action="widget-move" data-id="${widget.id}" aria-label="Move ${titles[widget.id]} left">${DKD.icon('back')}</button><button data-action="widget-resize" data-id="${widget.id}" aria-label="Resize ${titles[widget.id]}">${DKD.icon('resize')}</button><button data-action="widget-remove" data-id="${widget.id}" aria-label="Remove ${titles[widget.id]}">${DKD.icon('close')}</button></div>`:''}<button class="widget-main" data-action="${actions[widget.id]}" aria-label="Open ${titles[widget.id]}"><div class="widget-title">${DKD.icon(icons[widget.id])}${titles[widget.id]}</div>${body}</button></article>`;
};
DKD.mediaView=()=>`<div class="home-body dkd-media-home"><div class="welcome-heading"><div><h1>Media</h1><p>A moment between adventures.</p></div></div><div class="media-grid"><button class="media-card" data-action="gallery" style="background-image:linear-gradient(0deg,#081524,transparent),url('${DKD.art('lumen')}')">${DKD.icon('image')}Media Gallery<small>Explore your game artwork</small></button><button class="media-card" data-action="music">${DKD.icon('music')}Music<small>Original ambient console soundtrack</small></button><button class="media-card" data-action="trailer" style="background-image:linear-gradient(0deg,#081524,transparent),url('${DKD.art('apex')}')">${DKD.icon('video')}Game Showcase<small>Explore the arcade</small></button></div></div>`;
DKD.bindWidgetDrag=()=>{DKD.screen.querySelectorAll('[data-widget]').forEach(el=>{el.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',el.dataset.widget);});el.addEventListener('dragover',e=>e.preventDefault());el.addEventListener('drop',e=>{e.preventDefault();const src=e.dataTransfer.getData('text/plain'),dst=el.dataset.widget;if(src===dst)return;const a=DKD.state.widgets.findIndex(w=>w.id===src),b=DKD.state.widgets.findIndex(w=>w.id===dst);[DKD.state.widgets[a],DKD.state.widgets[b]]=[DKD.state.widgets[b],DKD.state.widgets[a]];DKD.persist();DKD.renderHome();});});};
