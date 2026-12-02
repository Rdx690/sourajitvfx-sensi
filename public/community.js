(() => {
  const config = window.SOURAJITVFX_CONFIG || {};
  const baseUrl = String(config.supabaseUrl || '').replace(/\/$/, '');
  const anonKey = String(config.supabaseAnonKey || '');
  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(baseUrl) && anonKey.length > 20;
  const sessionKey = 'sensi-community-session-v1';
  const votedKey = 'sensi-community-votes-v1';
  const authoredKey = 'sensi-community-authored-v1';
  const gameNames = {freefire:'Free Fire',bgmi:'BGMI',codm:'COD Mobile',universal:'Universal FPS'};
  const settingNames = {general:'General', 'red-dot':'Red Dot','2x':'2× Scope','3x':'3× Scope','4x':'4× Scope','6x':'6× Scope','8x':'8× Scope',awm:'AWM Scope','free-look':'Free Look',tpp:'TPP No Scope',standard:'Standard Sensitivity',ads:'ADS Sensitivity',tactical:'Tactical Scope',sniper:'Sniper Scope',gyro:'Gyroscope',look:'Look Sensitivity'};
  const $ = id => document.getElementById(id);
  const status = $('community-status');
  const feed = $('community-feed');
  const form = $('review-form');
  let reviews = [];
  let session = null;
  let rating = 5;
  let loading = false;

  function readIds(key) { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value.filter(x => typeof x === 'string') : []; } catch { return []; } }
  function saveId(key, id) { const ids = readIds(key); if (!ids.includes(id)) { ids.push(id); try { localStorage.setItem(key, JSON.stringify(ids.slice(-500))); } catch { /* voting still succeeds in the database */ } } }
  function setStatus(message, kind='info') { status.textContent = message; status.dataset.kind = kind; }
  function headers(token, extra={}) { return { apikey:anonKey, Authorization:`Bearer ${token || anonKey}`, 'Content-Type':'application/json', ...extra }; }
  async function responseJSON(response) {
    const text = await response.text(); let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = null; }
    if (!response.ok) {
      const message = data?.msg || data?.message || data?.hint || data?.error_description || data?.error || `Request failed (${response.status})`;
      const error = new Error(String(message).slice(0,220)); error.status = response.status; throw error;
    }
    return data;
  }
  function persistSession(value) {
    session = {access_token:value.access_token,refresh_token:value.refresh_token,expires_at:Date.now()+Number(value.expires_in || 3600)*1000,user:value.user};
    try { localStorage.setItem(sessionKey, JSON.stringify(session)); } catch { /* session is still available in memory */ }
    return session;
  }
  function loadSession() { try { const value = JSON.parse(localStorage.getItem(sessionKey) || 'null'); return value?.access_token && value?.user?.id ? value : null; } catch { return null; } }
  async function getSession() {
    if (!session) session = loadSession();
    if (session?.expires_at > Date.now()+60_000) return session;
    if (session?.refresh_token) {
      try {
        const response = await fetch(`${baseUrl}/auth/v1/token?grant_type=refresh_token`, {method:'POST',headers:headers(null),body:JSON.stringify({refresh_token:session.refresh_token})});
        return persistSession(await responseJSON(response));
      } catch { session = null; try { localStorage.removeItem(sessionKey); } catch { /* ignore */ } }
    }
    const response = await fetch(`${baseUrl}/auth/v1/signup`, {method:'POST',headers:headers(null),body:JSON.stringify({data:{sensi_guest:true}})});
    const value = await responseJSON(response);
    if (!value?.access_token || !value?.user?.id) throw new Error('Guest sign-in did not return a session. Enable anonymous sign-ins in Supabase Auth.');
    return persistSession(value);
  }
  async function rest(path, options={}) {
    const response = await fetch(`${baseUrl}/rest/v1/${path}`,options);
    return responseJSON(response);
  }
  function uuid(value) { return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value || ''); }
  function formatDate(value) {
    const date = new Date(value); if (Number.isNaN(date.getTime())) return 'RECENT';
    return new Intl.DateTimeFormat(undefined,{year:'numeric',month:'short',day:'numeric'}).format(date).toUpperCase();
  }
  function element(tag, className, text) {
    const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node;
  }
  function renderReviews() {
    feed.replaceChildren();
    const gameFilter = $('community-game-filter').value;
    const sort = $('community-sort').value;
    const targetId = new URLSearchParams(location.search).get('review');
    let shown = reviews.filter(review => gameFilter === 'all' || review.game === gameFilter);
    shown.sort((a,b) => sort === 'new' ? new Date(b.created_at)-new Date(a.created_at) : (Number(b.upvotes)-Number(a.upvotes)) || (new Date(b.created_at)-new Date(a.created_at)));
    $('community-count').innerHTML = `COMMUNITY BUILDS <span>${shown.length}</span>`;
    $('community-empty').hidden = shown.length !== 0;
    shown.forEach(review => {
      const card = element('article','review-card'); card.id = `review-${review.id}`;
      if (review.id === targetId) card.classList.add('review-highlight');
      const top = element('div','review-card-top');
      const identity = element('div','review-player');
      const avatar = element('span','review-avatar',(review.author_name || 'G').trim().slice(0,1).toUpperCase());
      const author = element('div','review-author'); author.append(element('strong','',review.author_name || 'Guest'),element('small','',formatDate(review.created_at)));
      identity.append(avatar,author);
      const ratingBox = element('div','review-stars'); ratingBox.textContent = `${'★'.repeat(Math.max(0,Math.min(5,Number(review.rating)||0)))}${'☆'.repeat(5-Math.max(0,Math.min(5,Number(review.rating)||0)))}`; ratingBox.setAttribute('aria-label',`${review.rating} out of 5 stars`);
      top.append(identity,ratingBox);
      const title = element('div','review-build-title');
      title.append(element('strong','',review.device_name),element('span','',`${gameNames[review.game] || 'Game'} · ${(review.style || 'balanced').toUpperCase()}`));
      const note = element('p','review-note',review.note || 'Shared sensitivity setup.');
      const settings = element('div','review-settings');
      const entries = Object.entries(review.settings || {}).slice(0,8);
      entries.forEach(([key,value])=>settings.append(element('span','setting-chip',`${settingNames[key] || key}: ${Number(value)}`)));
      const actions = element('div','review-actions');
      const upvoted = readIds(votedKey).includes(review.id);
      const own = readIds(authoredKey).includes(review.id);
      const vote = element('button',`vote-button${upvoted?' is-voted':''}`,`${upvoted?'✓':'↑'}  ${Number(review.upvotes)||0} helpful`); vote.type='button'; vote.disabled=upvoted || own; vote.setAttribute('aria-label',`${Number(review.upvotes)||0} helpful votes${upvoted?' — you voted':own?' — your review':''}`); vote.addEventListener('click',()=>upvote(review.id,vote));
      const share = element('button','share-review-button','SHARE ↗'); share.type='button'; share.addEventListener('click',()=>shareReview(review.id));
      actions.append(vote,share); card.append(top,title,note,settings,actions); feed.append(card);
    });
    if (targetId && uuid(targetId)) requestAnimationFrame(()=>document.getElementById(`review-${targetId}`)?.scrollIntoView({behavior:'smooth',block:'center'}));
  }
  async function loadReviews() {
    if (!configured || loading) return;
    loading = true; setStatus('Loading community builds…');
    try {
      const game = $('community-game-filter').value;
      const params = new URLSearchParams({select:'id,author_name,device_name,game,style,rating,note,settings,upvotes,created_at',order:$('community-sort').value==='new'?'created_at.desc':'upvotes.desc,created_at.desc',limit:'60'});
      if (game !== 'all') params.set('game',`eq.${game}`);
      const target = new URLSearchParams(location.search).get('review'); if (uuid(target)) params.set('id',`eq.${target}`);
      reviews = await rest(`sensi_reviews?${params}`,{headers:headers(null),cache:'no-store'});
      if (!Array.isArray(reviews)) reviews=[];
      setStatus(reviews.length ? 'Shared player builds · guest votes are limited to one per account.' : 'Community is ready. Share the first setup.','ready');
      renderReviews();
    } catch(error) {
      const message = /anonymous|anonymous sign/i.test(error.message) ? 'Enable Anonymous Sign-Ins in Supabase Authentication, then refresh.' : 'Community connection failed. Check the Supabase URL, anon key, SQL schema, and public network settings.';
      setStatus(message,'error');
    } finally { loading=false; }
  }
  function updateRating(value) {
    rating=Math.max(1,Math.min(5,Number(value)||5)); $('review-rating').value=String(rating);
    document.querySelectorAll('#rating-picker button').forEach(button=>{const active=Number(button.dataset.rating)<=rating;button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(Number(button.dataset.rating)===rating));});
  }
  function snapshot() { return typeof window.getSensitivitySnapshot === 'function' ? window.getSensitivitySnapshot() : null; }
  function openComposer() {
    if (!configured) { setStatus('Connect Supabase and set the two public Vercel build variables first. See README.md for setup.','error'); return; }
    const current=snapshot();
    if (!current) return;
    $('review-device-label').textContent=current.deviceName;
    $('review-game-label').textContent=`${gameNames[current.game] || current.gameName} · ${current.style.toUpperCase()}`;
    form.hidden=false; form.scrollIntoView({behavior:'smooth',block:'center'}); $('review-name').focus({preventScroll:true});
  }
  async function submitReview(event) {
    event.preventDefault(); if (!configured) return;
    const current=snapshot(); const button=$('submit-review'); if (!current) return;
    const name=$('review-name').value.trim().slice(0,24) || 'Guest';
    const note=$('review-note').value.trim().slice(0,280);
    button.disabled=true; button.innerHTML='POSTING…';
    try {
      const user=await getSession();
      const body={author_id:user.user.id,author_name:name,device_name:String(current.deviceName).slice(0,120),game:current.game,style:current.style,rating, note, settings:current.settings};
      const created=await rest('sensi_reviews?select=id',{method:'POST',headers:headers(user.access_token,{Prefer:'return=representation'}),body:JSON.stringify(body)});
      const reviewId=created?.[0]?.id;
      if (reviewId) saveId(authoredKey,reviewId);
      form.hidden=true; $('review-name').value=''; $('review-note').value=''; updateRating(5);
      setStatus('Your setup is live. Copy its share link so other players can find it.','ready');
      if (reviewId) { const url=new URL(location.href); url.searchParams.set('review',reviewId); history.replaceState({},'',url); }
      await loadReviews();
      if (reviewId) await shareReview(reviewId);
    } catch(error) {
      setStatus(error.status===401 || error.status===403 ? 'Posting was blocked by Supabase Auth or row-level security. Check the setup steps.' : `Could not post: ${error.message}`,'error');
    } finally { button.disabled=false; button.innerHTML='POST REVIEW <span>↗</span>'; }
  }
  async function upvote(id,button) {
    if (!configured || button.disabled) return;
    button.disabled=true; button.textContent='VOTING…';
    try {
      const user=await getSession();
      await rest('sensi_votes',{method:'POST',headers:headers(user.access_token,{Prefer:'return=minimal'}),body:JSON.stringify({review_id:id,voter_id:user.user.id})});
      saveId(votedKey,id); setStatus('Vote counted. Thanks for helping players find a good setup.','ready'); await loadReviews();
    } catch(error) {
      if (error.status===409) { saveId(votedKey,id); setStatus('You already voted for this setup.','ready'); await loadReviews(); }
      else if (error.status===401 || error.status===403) { setStatus('Vote was blocked by anonymous sign-in or the database policies. Check Supabase setup.','error'); button.disabled=false; button.textContent='↑  Helpful'; }
      else { setStatus(`Vote failed: ${error.message}`,'error'); button.disabled=false; button.textContent='↑  Try again'; }
    }
  }
  async function shareReview(id,quiet=false) {
    const url=new URL(location.href); url.search=''; url.hash=''; url.searchParams.set('review',id);
    try { await navigator.clipboard.writeText(url.toString()); if (!quiet) setStatus('Share link copied. Send it to your squad.','ready'); }
    catch { history.replaceState({},'',url); if (!quiet) setStatus('Review link opened. Copy the page address to share it.','ready'); }
  }
  $('open-review').addEventListener('click',openComposer);
  $('close-review').addEventListener('click',()=>{form.hidden=true;});
  $('review-form').addEventListener('submit',submitReview);
  document.querySelectorAll('#rating-picker button').forEach(button=>button.addEventListener('click',()=>updateRating(button.dataset.rating)));
  $('community-game-filter').addEventListener('change',loadReviews);
  $('community-sort').addEventListener('change',loadReviews);
  updateRating(5);
  if (!configured) {
    $('open-review').disabled=true;
    setStatus('Community sharing is ready to connect. Configure Supabase and the two public Vercel build variables to turn on shared reviews and votes.','setup');
    $('community-count').innerHTML='COMMUNITY BUILDS <span>—</span>';
    $('community-empty').hidden=true;
  } else loadReviews();
})();
