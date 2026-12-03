(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {
    sprout:'<path d="M12 22v-7M12 15C4 15 3 10 3 5c5 0 9 2 9 7M12 16c0-6 3-9 9-9 0 6-3 9-9 9"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 3H20v19H6.5A2.5 2.5 0 0 1 4 19.5v-14A2.5 2.5 0 0 1 6.5 3Z"/>',
    layers:'<path d="m12 3 10 6-10 6L2 9l10-6Zm-10 12 10 6 10-6M2 12l10 6 10-6"/>',
    archive:'<rect x="3" y="3" width="18" height="4" rx="1"/><path d="M5 7v14h14V7M10 11h4"/>',
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', right:'<path d="m9 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="m5 15 7-7 7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',
    more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    edit:'<path d="m16 3 5 5-12 12-6 1 1-6L16 3ZM14 5l5 5"/>',move:'<path d="M4 5h7M4 12h13M4 19h7m3-11 4 4-4 4"/>',
    order:'<path d="M8 3v18m-4-4 4 4 4-4M15 5h6M15 10h4M15 15h2"/>',list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',restore:'<path d="M3 10a9 9 0 1 1 2 8M3 3v7h7"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',
    code:'<path d="m8 5-7 7 7 7m8-14 7 7-7 7m-3-16-2 18"/>',file:'<path d="M14 2H5v20h14V7l-5-5ZM14 2v6h5M8 13h8M8 17h5"/>',
    panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',spark:'<path d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  Object.assign(icons,{grip:'<circle cx="8" cy="5" r="1"/><circle cx="16" cy="5" r="1"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/><circle cx="8" cy="19" r="1"/><circle cx="16" cy="19" r="1"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',link:'<path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',external:'<path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7"/>'});
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.folder}</svg>`;
  const button = (label, action, id = '', style = '', symbol = '') => `<button type="button" class="btn ${style}" data-action="${action}" data-id="${esc(id)}">${symbol ? icon(symbol) : ''}${esc(label)}</button>`;
  const iconButton = (label, action, id = '', symbol = 'more', extra = '') => `<button type="button" class="icon-btn ${extra}" aria-label="${esc(label)}" data-action="${action}" data-id="${esc(id)}">${icon(symbol)}</button>`;
  const storageKey = 'kaizen-v11-study';
  let saved;
  try { const candidate = JSON.parse(localStorage.getItem(storageKey)||localStorage.getItem('kaizen-spec001-v2')); if (candidate?.version === 2 && ['areas','topics','lessons','projects','events'].every(k => Array.isArray(candidate[k]))) saved = candidate; } catch (_) {}
  const model = new KaizenDomain.Model(saved || window.KaizenSeed);
  const ui = {page:{},tab:{},lastArea:'web',expanded:new Set(),mobile:false,collapsed:false};
  let route, modalState = null, menu = null, toastTimer, undo = null, opener = null, storageFailed = false, hoverPreview = null;
  const displaySettings={density:'comfortable',summary:true,progress:true,path:false,source:true};
  try{Object.assign(displaySettings,JSON.parse(localStorage.getItem('kaizen-v11-display')||'{}'));}catch(_){}
  function display(){return displaySettings;}
  function sortAttrs(item,group=''){return `data-sort-item="${esc(item.id)}" data-sort-group="${esc(group||item.kind+':'+(item.parent||'root'))}" ${item.kind!=='area'&&group!=='draft-order'?`data-hover-preview="${esc(item.id)}"`:''}`;}
  function handle(item,draft=false){const disabled=!draft&&filters().sort==='name';return `<button type="button" class="drag-handle" data-drag-handle="${esc(item.id)}" data-action="${draft?'order-grip':'order-item'}" data-id="${esc(item.id)}" aria-label="Reorganizar ${esc(item.name)}" aria-description="Segure e arraste; Alt e setas para reordenar; Enter abre Organizar." title="${disabled?'Selecione a ordem do percurso para arrastar':'Segure e arraste. Alt + setas para reordenar; Enter para organizar.'}" ${disabled?'disabled':''}>${icon('grip')}</button>`;}
  const levelClass = x => ({'Básico':'basic','Intermediário':'intermediate','Avançado':'advanced'}[x] || 'neutral');
  const badge = x => `<span class="badge ${levelClass(x)}">${esc(x || 'Sem nível')}</span>`;
  const stateBadge = id => { const s = model.stats(id); return `<span class="badge ${s.status === 'Concluído' ? 'done' : 'status'}">${s.total ? esc(s.status) : 'Sem aulas'}</span>`; };
  const labelFor = item => item?.kind === 'area' ? 'Área' : item?.kind === 'lesson' ? 'Aula' : model.get(item?.parent)?.kind === 'area' ? 'Disciplina' : 'Subtópico';
  const href = item => item.kind === 'area' ? '#/area/' + encodeURIComponent(item.id) : item.kind==='lesson'?'#/lesson/'+encodeURIComponent(item.id):'#/topic/'+encodeURIComponent(item.id);
  const date = raw => raw ? new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(raw)) : '—';
  const views=KaizenViews({model,esc,icon,button,iconButton,badge,href,labelFor,date,handle,sortAttrs,display});
  const studies=KaizenStudyViews({model,esc,icon,button,iconButton,badge,href,display,sortAttrs,handle,filters});
  function parseRoute() { const parts = location.hash.replace(/^#\/?/,'').split('/'); return {type:parts[0] || 'area',id:decodeURIComponent(parts[1] || 'web')}; }
  function currentArea() { const item = model.get(route.id); return model.area(item?.id)?.id || ui.lastArea || model.state.areas[0]?.id; }
  function filters() { const key = location.hash; return ui.page[key] ||= {query:'',level:'',sort:'order',view:'grid',kind:'',scope:'own',area:'',completion:'',review:false,finish:false}; }
  function navigate(hash) { closeMenu(); if (location.hash === hash) { render(); focusHeading(); } else location.hash = hash; }
  function focusHeading() { const h = $('#content h1'); if (h) { h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); h.addEventListener('blur',() => h.removeAttribute('tabindex'),{once:true}); } }
  function persist() { try { localStorage.setItem(storageKey,JSON.stringify(model.state)); storageFailed=false; } catch (_) { storageFailed=true; } }
  function toast(message, canUndo = false) { clearTimeout(toastTimer); const el=$('#toast'); el.hidden=false; el.innerHTML=`${icon('check')}<span>${esc(message)}</span>${canUndo ? button('Desfazer','undo','','small') : ''}`; toastTimer=setTimeout(() => {el.hidden=true;undo=null;},7000); }
  function commit(change, message, canUndo = true) { const previous=JSON.stringify(model.state); change(); if (canUndo) undo=previous; persist(); render(); toast(storageFailed ? message+' Alteração mantida nesta sessão.' : message,canUndo); }
  function ordered(rows) { return filters().sort === 'name' ? [...rows].sort((a,b) => a.name.localeCompare(b.name,'pt-BR')) : rows; }
  function breadcrumbs() {
    let entries=[{name:'Áreas',url:'#/areas'}];
    if(route.type==='lessons'||route.type==='reviews'){entries.push({name:route.type==='lessons'?'Minhas aulas':'Revisar conteúdo'});}
    else if (route.type === 'archive') entries.push({name:'Arquivados'});
    else if (route.type === 'area' || route.type === 'topic' || route.type === 'lesson') entries.push(...model.chain(route.id).map(x => ({name:x.name,url:href(x)})));
    return entries.map((x,i) => `${i ? icon('right') : ''}${i === entries.length-1 ? `<span class="current">${esc(x.name)}</span>` : `<a href="${x.url}">${esc(x.name)}</a>`}`).join('');
  }
  function tree(parent,depth=0) {
    if (depth > 8) return '';
    return model.topics(parent).map(x => `<div style="padding-left:${depth*11}px"><div class="row" style="gap:0;flex-wrap:nowrap">${model.topics(x.id).length ? `<button type="button" class="icon-btn" style="width:22px;height:26px" data-action="expand" data-id="${x.id}" aria-expanded="${ui.expanded.has(x.id)}" aria-label="${ui.expanded.has(x.id)?'Recolher':'Expandir'} ${esc(x.name)}">${icon(ui.expanded.has(x.id)?'down':'right')}</button>` : ''}<a data-drop-parent="${x.id}" class="tree-link ${route.id===x.id||(route.type==='lesson'&&model.get(route.id)?.parent===x.id)?'current':''}" href="${href(x)}" ${route.id===x.id||(route.type==='lesson'&&model.get(route.id)?.parent===x.id)?'aria-current="page"':''}>${esc(x.name)}</a></div>${ui.expanded.has(x.id)?tree(x.id,depth+1):''}</div>`).join('');
  }
  function sidebar() {
    const area=currentArea();
    return `<aside class="sidebar ${ui.mobile?'mobile-open':''}" aria-label="Navegação principal"><a class="brand" href="#/areas"><span class="brand-mark">${icon('sprout')}</span><span class="nav-text">kaizen<span style="color:#8ca183">.</span></span></a><div class="workspace"><span class="workspace-avatar">MR</span><div class="nav-text"><strong class="small">Meu espaço</strong><div class="muted" style="font-size:10px">Aprendizado pessoal</div></div></div><nav><div class="side-label nav-text">Organização</div><a class="side-link ${route.type==='areas'?'active':''}" href="#/areas">${icon('grid')}<span class="nav-text">Minhas áreas</span><span class="count nav-text">${model.state.areas.filter(x=>model.active(x.id)).length}</span></a><a class="side-link ${route.type==='archive'?'active':''}" href="#/archive">${icon('archive')}<span class="nav-text">Arquivados</span><span class="count nav-text">${model.all().filter(x=>x.archived).length}</span></a><div class="side-label nav-text">Estudo</div><a class="side-link ${route.type==='lessons'?'active':''}" href="#/lessons/${area||'all'}">${icon('book')}<span class="nav-text">Minhas aulas</span><span class="count nav-text">${model.studyLessons(area).length}</span></a><a class="side-link ${route.type==='reviews'?'active':''}" href="#/reviews/${area||'all'}">${icon('restore')}<span class="nav-text">Revisar conteúdo</span><span class="count nav-text">${model.studyLessons(area).filter(x=>x.review).length}</span></a><button type="button" class="side-link" data-action="study-continue" data-id="${area||''}">${icon('right')}<span class="nav-text">Continuar estudos</span></button><div class="side-label row spread nav-text"><span>Áreas de estudo</span>${iconButton('Criar área','new-area','','plus')}</div>${model.state.areas.filter(x=>model.active(x.id)).map(x=>`<a data-drop-parent="${x.id}" class="side-link ${area===x.id&&['area','topic','lesson','lessons','reviews'].includes(route.type)?'active':''}" href="${href(x)}"><span class="area-dot" style="background:${x.color==='blue'?'#7a91b4':x.color==='amber'?'#bd985d':'#5a8d66'}"></span><span class="nav-text side-area">${esc(x.name)}</span></a>${area===x.id&&['area','topic','lesson','lessons','reviews'].includes(route.type)?`<div class="side-tree nav-text">${tree(x.id)}</div>`:''}`).join('')}</nav><div class="side-bottom"><div class="demo-note nav-text">${icon('spark')} <strong>Um passo de cada vez.</strong><br>Organize o percurso e ajuste a rota quando precisar.<br><span style="font-size:10px">V1.1 · Percurso e estudo</span></div><div class="profile"><div class="avatar">MR</div><div class="nav-text"><strong style="font-size:11px">Mateus Rodrigues</strong><div class="muted" style="font-size:10px">Espaço pessoal</div></div></div></div></aside>`;
  }
  function metrics(id) {
    const item=model.get(id),s=model.stats(id),root=item?.kind==='area';
    const stat=(symbol,value,label)=>`<div class="overview-stat">${icon(symbol)}<div><div class="stat-value">${value}</div><div class="stat-label">${label}</div></div></div>`;
    return `<div class="overview">${stat('layers',model.topics(id).length,root?'Disciplinas':'Subtópicos')}<span class="separator"></span>${stat('book',s.total,'Aulas no percurso')}<span class="separator"></span>${stat('folder',model.projects(id).length,'Projetos preparados')}<div class="overview-note">${s.total ? 'Organização flexível. Estude na ordem que fizer sentido para você.' : 'Um espaço em branco para o seu próximo aprendizado.'}</div></div>`;
  }
  function toolbar(placeholder,level=true,archive=false) {
    const f=filters();
    return `<div class="toolbar"><div class="filters"><label class="search-field"><span class="sr-only">${placeholder}</span>${icon('search')}<input class="control" data-filter="query" placeholder="${placeholder}" value="${esc(f.query)}" autocomplete="off"></label>${level?`<label><span class="sr-only">Filtrar por nível</span><select class="control" data-filter="level"><option value="">Todos os níveis</option>${['Básico','Intermediário','Avançado'].map(x=>`<option ${f.level===x?'selected':''}>${x}</option>`).join('')}</select></label>`:''}${archive?`<label><span class="sr-only">Tipo de registro</span><select class="control" data-filter="kind"><option value="">Todos os tipos</option>${[['area','Áreas'],['topic','Tópicos'],['lesson','Aulas']].map(([v,l])=>`<option value="${v}" ${f.kind===v?'selected':''}>${l}</option>`).join('')}</select></label><label><span class="sr-only">Abrangência do arquivo</span><select class="control" data-filter="scope"><option value="own" ${f.scope==='own'?'selected':''}>Arquivamentos diretos</option><option value="all" ${f.scope==='all'?'selected':''}>Incluir ramo completo</option></select></label>`:''}</div><div class="row">${!archive?`<label><span class="sr-only">Ordenação da visualização</span><select class="control" data-filter="sort"><option value="order" ${f.sort==='order'?'selected':''}>Ordem do percurso</option><option value="name" ${f.sort==='name'?'selected':''}>Nome: A–Z</option></select></label>${button('Exibição','display','','small','panel')}<div class="view-switch" aria-label="Visualização"><button type="button" class="icon-btn" data-action="view-grid" aria-label="Visualizar em cards" aria-pressed="${f.view==='grid'}">${icon('grid')}</button><button type="button" class="icon-btn" data-action="view-list" aria-label="Visualizar em lista" aria-pressed="${f.view==='list'}">${icon('list')}</button></div>`:''}</div></div>`;
  }
  function chips() {
    const f=filters(),values=[['query',f.query&&'Busca: '+f.query],['level',f.level],['kind',f.kind&&({area:'Áreas',topic:'Tópicos',lesson:'Aulas'}[f.kind])]];
    return values.some(x=>x[1])?`<div class="chips">${values.filter(x=>x[1]).map(([k,v])=>`<span class="chip">${esc(v)}<button type="button" data-action="clear-filter" data-id="${k}" aria-label="Remover filtro ${esc(v)}">${icon('close')}</button></span>`).join('')}${button('Limpar filtros','clear-filters','','ghost small')}</div>`:'';
  }
  function empty(title,description,action='clear-filters',label='Limpar filtros',id='') { return `<div class="empty-state">${icon('folder')}<h3>${esc(title)}</h3><p>${esc(description)}</p>${action?button(label,action,id,'',action==='clear-filters'?'close':'plus'):''}</div>`; }
  function card(item,index){return views.card(item,index);}
  function topicRows(rows,isAreas=false){return views.topicRows(rows,isAreas);}
  function topicCollection(rows,parent) {
    const shown=ordered(model.filter(rows,filters()));
    let content;
    if(!shown.length)content=rows.length?empty('Nenhum resultado por aqui','Tente outro nome ou ajuste os filtros.'):empty('Seu percurso começa aqui','Crie um agrupamento. Você pode adicionar as aulas depois.','new-topic','Criar '+(model.get(parent)?.kind==='area'?'disciplina':'subtópico'),parent);
    else content=filters().view==='list'?topicRows(shown):`<div class="topic-grid">${shown.map(x=>card(x,rows.indexOf(x))).join('')}<button type="button" class="new-card" data-action="new-topic" data-id="${parent}">${icon('plus')}<strong>${model.get(parent)?.kind==='area'?'Nova disciplina':'Novo subtópico'}</strong><span>Um novo passo no seu percurso</span></button></div>`;
    return `<div class="result-line"><span>${shown.length} de ${rows.length} ${model.get(parent)?.kind==='area'?'disciplinas':'subtópicos'}</span><span>${filters().sort==='name'?'Ordenação apenas visual':'Na ordem do seu percurso'}</span></div>${dragTip()}${content}`;
  }
  function areasPage() {
    const rows=model.state.areas.filter(x=>model.active(x.id)),shown=ordered(model.filter(rows,{query:filters().query}));
    return `<div class="page-title"><div><div class="eyebrow">Seu espaço de aprendizado</div><h1>Minhas áreas</h1><p>Organize o que você quer aprender. Cada área tem seu próprio percurso.</p></div>${button('Nova área','new-area','','primary','plus')}</div>${toolbar('Buscar área...',false)}${chips()}${shown.length?(filters().view==='list'?topicRows(shown,true):`<div class="topic-grid">${shown.map((x,i)=>card(x,i)).join('')}<button type="button" class="new-card" data-action="new-area">${icon('plus')}<strong>Nova área de estudo</strong><span>Abra espaço para aprender algo novo</span></button></div>`):empty(rows.length?'Nenhuma área encontrada':'O que você quer aprender?','Crie uma área ou restaure uma que está no arquivo.',rows.length?'clear-filters':'new-area',rows.length?'Limpar filtros':'Criar área')}`;
  }
  function detailsPanel(item){return views.detailContent(item);}
  function areaPage(item) {
    const tab=ui.tab[item.id]||'topics';
    return `<div class="page-title"><div><div class="eyebrow">Área de estudo</div><h1>${esc(item.name)}</h1><p>${esc(item.description||'Crie disciplinas e organize o seu percurso de aprendizado.')}</p></div><div class="row">${button('Organizar','order',item.id,'','order')}${iconButton('Ações da área','menu',item.id)}${button('Nova disciplina','new-topic',item.id,'primary','plus')}</div></div>${studies.resume(item.id)}${metrics(item.id)}<div class="tabs" role="tablist" aria-label="Conteúdo da área"><button role="tab" aria-selected="${tab==='topics'}" aria-controls="area-panel" id="area-topics" class="tab" data-action="tab-topics">Disciplinas <span class="badge">${model.topics(item.id).length}</span></button><button role="tab" aria-selected="${tab==='details'}" aria-controls="area-panel" id="area-details" class="tab" data-action="tab-details">Sobre a área</button></div><section id="area-panel" role="tabpanel" aria-labelledby="area-${tab==='topics'?'topics':'details'}">${tab==='topics'?`${toolbar('Buscar disciplina...')}${chips()}<div id="filtered-results">${topicCollection(model.topics(item.id),item.id)}</div>`:detailsPanel(item)}</section>`;
  }
  function lessonRows(rows){const f=filters();let shown=ordered(model.filter(rows,{query:f.query})).filter(x=>(!f.completion||(f.completion==='done'?x.done:!x.done))&&(!f.review||x.review)&&(!f.finish||x.finishMaterial));const body=shown.length?(f.view==='grid'?studies.lessonCards(shown):studies.lessonRows(shown)):empty(rows.length?'Nenhuma aula corresponde aos filtros':'Ainda não há aulas diretas',rows.length?'Ajuste os filtros ou consulte as demais aulas.':'Cadastre sua primeira aula neste tópico.',rows.length?'study-clear':'new-lesson',rows.length?'Limpar filtros':'Nova aula',route.id);return `${studies.inlineFilters()}<div class="result-line"><span>${shown.length} de ${rows.length} aulas diretas</span><span>Conclusão manual e reversível</span></div>${dragTip()}${body}`;}
  function topicPage(item) {
    const kids=model.topics(item.id),lessons=model.lessons(item.id),tab=ui.tab[item.id]||(lessons.length?'lessons':kids.length?'topics':'lessons');
    const tabs=[['lessons','Aulas diretas',lessons.length],['topics','Subtópicos',kids.length],['details','Detalhes',null]];
    return `<a class="back-link" href="${href(model.get(item.parent))}">${icon('left')}Voltar para ${esc(model.get(item.parent).name)}</a><div class="page-title"><div class="row" style="flex-wrap:nowrap"><span class="topic-heading-icon">${icon(item.id==='d15'?'spark':'book')}</span><div><div class="row" style="margin-bottom:8px"><span class="eyebrow">${labelFor(item)}</span>${badge(item.level)}</div><h1>${esc(item.name)}</h1></div></div><div class="row">${button('Editar tópico','edit',item.id,'','edit')}${iconButton('Ações do tópico','menu',item.id)}</div></div>${item.summary?`<p class="muted" style="margin:-10px 0 24px;max-width:750px;font-size:13px">${esc(item.summary)}</p>`:''}${metrics(item.id)}<div class="tabs" role="tablist" aria-label="Conteúdo do tópico">${tabs.map(([id,name,n])=>`<button role="tab" aria-selected="${tab===id}" aria-controls="topic-panel" id="topic-${id}" class="tab" data-action="tab-${id}">${name}${n!==null?`<span class="badge">${n}</span>`:''}</button>`).join('')}</div><section id="topic-panel" role="tabpanel" aria-labelledby="topic-${tab}">${tab==='details'?detailsPanel(item):`<div class="section-heading" style="margin-top:0"><h3>${tab==='topics'?'Agrupamentos deste tópico':'Conteúdo deste tópico'}</h3><div class="row">${button('Organizar','order',item.id,'small','order')}${button(tab==='topics'?'Novo subtópico':'Nova aula',tab==='topics'?'new-topic':'new-lesson',item.id,'primary small','plus')}</div></div>${toolbar(tab==='topics'?'Buscar subtópico...':'Buscar aula...',tab==='topics')}${chips()}<div id="filtered-results">${tab==='topics'?topicCollection(kids,item.id):lessonRows(lessons)}</div>`}</section>`;
  }
  function archivePage() {
    const f=filters(),all=model.all().filter(x=>f.scope==='all'?!model.active(x.id):x.archived),rows=model.filter(all,{query:f.query,kind:f.kind,area:f.area}).sort((a,b)=>(b.archivedAt||'').localeCompare(a.archivedAt||''));
    return `<div class="page-title"><div><div class="eyebrow">Seu conteúdo preservado</div><h1>Arquivados</h1><p>Retome o que fizer sentido, com os registros e marcações preservados.</p></div><a class="btn" href="#/areas">${icon('left')}Voltar às áreas</a></div><div class="archive-note">${icon('info')}<span>Arquivar retira o conteúdo do percurso ativo. Ao restaurar um agrupamento, itens que já estavam arquivados individualmente continuam no arquivo.</span></div>${toolbar('Buscar no arquivo...',false,true)}${chips()}<div class="result-line"><span>${rows.length} ${f.scope==='all'?'registros fora do percurso ativo':'arquivamentos diretos'}</span><span>Mais recentes primeiro</span></div>${rows.length?`<div class="table-wrap"><table><thead><tr><th>CONTEÚDO</th><th>TIPO</th><th>ARQUIVAMENTO</th><th><span class="sr-only">Ações</span></th></tr></thead><tbody>${rows.map(x=>{const blocker=model.blocker(x.id);return `<tr><td><strong>${esc(x.name)}</strong><span class="subtext">${esc(model.path(x.id))}</span></td><td><span class="badge neutral">${labelFor(x)}</span></td><td>${x.archived?date(x.archivedAt):'<span class="badge neutral">Pelo agrupamento</span>'}${blocker?`<span class="subtext">Ancestral: ${esc(blocker.name)}</span>`:''}</td><td><div class="table-actions">${button(blocker?'Restaurar ancestral':'Restaurar','restore',blocker?blocker.id:x.id,'small','restore')}${iconButton('Consultar '+x.name,'archived-details',x.id,'info')}</div></td></tr>`;}).join('')}</tbody></table></div>`:empty(all.length?'Nenhum resultado encontrado':'Tudo em seu lugar','Os conteúdos que você arquivar aparecerão aqui.',all.length?'clear-filters':'',all.length?'Limpar filtros':'')}`;
  }
  function render() {
    hoverPreview?.close();
    route=parseRoute();const area=currentArea();if(area)ui.lastArea=area;
    $('#app').dataset.density=displaySettings.density;
    const item=model.get(route.id);if(route.type==='lesson'&&item)for(const parent of model.chain(item.id))ui.expanded.add(parent.id);let content;
    if(route.type==='areas')content=areasPage();
    else if(route.type==='archive')content=archivePage();
    else if(route.type==='lessons'||route.type==='reviews')content=studies.list(route.id==='all'?'':route.id,route.type==='reviews');
    else if(route.type==='lesson'&&item?.kind==='lesson'&&model.active(item.id))content=studies.lessonPage(item);
    else if(item&&model.active(item.id))content=route.type==='area'?areaPage(item):topicPage(item);
    else content=empty('Este conteúdo não está no percurso ativo','Ele pode estar arquivado. Consulte o arquivo para encontrar e restaurar o conteúdo.','go-archive','Consultar arquivo');
    $('#app').innerHTML=`<div class="app-shell ${ui.collapsed?'sidebar-collapsed':''}">${ui.mobile?'<div class="sidebar-backdrop" data-action="sidebar-toggle"></div>':''}${sidebar()}<div class="workspace-main"><header class="topbar"><div class="row" style="flex-wrap:nowrap;min-width:0">${iconButton('Alternar sidebar','sidebar-toggle','','panel')}<nav class="breadcrumb" aria-label="Caminho de navegação">${breadcrumbs()}</nav></div><div class="top-actions"><span class="version-chip">V1.1</span><button class="global-search" data-action="search">${icon('search')}<span>Buscar no percurso</span><span class="kbd">Ctrl K</span></button><div class="avatar" aria-label="Espaço de Mateus Rodrigues">MR</div></div></header><main class="content" id="content">${content}${storageFailed?'<p class="storage-notice">Armazenamento indisponível. As alterações desta prévia estão mantidas apenas na sessão atual.</p>':''}</main></div></div>`;
  }
  function closeMenu() { if(menu){menu.remove();menu=null;} }
  function openMenu(target,id) {
    closeMenu();const item=model.get(id),isArea=item.kind==='area';menu=document.createElement('div');menu.className='menu-pop';menu.setAttribute('role','menu');menu.setAttribute('aria-label','Ações de '+item.name);
    const entry=(label,action,symbol,cls='')=>`<button type="button" role="menuitem" class="${cls}" data-action="${action}" data-id="${id}">${icon(symbol)}${label}</button>`;
    menu.innerHTML=`${entry('Pré-visualizar','preview','eye')}${entry('Editar','edit','edit')}${!isArea?entry('Mover para...','move','move'):''}${entry('Alterar ordem','order-item','order')}<hr>${entry('Arquivar','archive','archive','destructive')}`;document.body.append(menu);
    const box=target.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(box.right-190,window.innerWidth-198))+'px';menu.style.top=Math.min(box.bottom+5,window.innerHeight-menu.offsetHeight-8)+'px';menu.querySelector('button').focus();
  }
  function modalHeader(title,sub,symbol='edit') {return `<header class="modal-head"><div><div class="row"><span class="topic-symbol" style="width:30px;height:30px">${icon(symbol)}</span><h2 id="modal-title">${esc(title)}</h2></div>${sub?`<p>${esc(sub)}</p>`:''}</div>${iconButton('Fechar modal','close-modal','','close')}</header>`;}
  function field(label,name,value='',type='input',optional=false) { return `<label class="field"><span>${label}${optional?' <span class="optional">Opcional</span>':''}</span>${type==='textarea'?`<textarea name="${name}" rows="3">${esc(value)}</textarea>`:`<input name="${name}" value="${esc(value)}" ${optional?'':'required'} autocomplete="off">`}</label>`; }
  function footer(label='Salvar alterações',style='primary',hint='Alterações nesta prévia') {return `<footer class="modal-foot"><span class="muted small">${hint}</span><div class="row">${button('Cancelar','close-modal')}<button type="submit" class="btn ${style}">${esc(label)}</button></div></footer>`;}
  function showModal(type,id='',kind='',parent='') {
    hoverPreview?.close();
    if(type==='lesson')type='preview';
    closeMenu();opener={action:document.activeElement?.dataset.action,id:document.activeElement?.dataset.id};
    modalState={type,id,kind,parent,dirty:false};const item=model.get(id);let html='';
    if(type==='create'||type==='edit') {
      const isEdit=type==='edit',actual=isEdit?item.kind:kind,where=isEdit?item.parent:parent;
      modalState.editorKind=actual;modalState.parent=where;
      html=views.editor(isEdit?item:null,actual,where,isEdit);
    } else if(type==='preview'){html=views.preview(item);
    } else if(type==='display'){html=displayDialog();
    } else if(type==='move') {
      const destinations=model.destinations(id);modalState.destination=item.parent;
      html=`<form data-form="move">${modalHeader('Mover '+labelFor(item).toLowerCase(),'Escolha um destino dentro da mesma área.','move')}<div class="modal-body"><div><div class="location-label">MOVENDO</div><strong class="small">${esc(item.name)}</strong><div class="muted small" style="margin-top:5px">De: ${esc(model.path(item.parent))}</div></div><label class="field">Buscar destino<input data-destination-search placeholder="Nome do agrupamento..." autocomplete="off"></label><div class="destination-list" role="radiogroup" aria-label="Destino do conteúdo">${destinations.map(x=>`<label class="destination-item" data-destination-name="${esc(KaizenDomain.normalize(model.path(x.id)))}"><input type="radio" name="destination" value="${x.id}" ${x.id===item.parent?'checked':''}><span>${esc(x.name)}<small>${esc(model.path(x.id))}</small></span></label>`).join('')}</div><div class="move-preview"><div class="location-label">NOVO CAMINHO</div><div class="path-block" id="move-path">${esc(model.path(item.parent)+' / '+item.name)}</div></div><div class="modal-callout">O conteúdo será colocado no fim da sequência. Identidade, marcações e vínculos são preservados.${item.kind==='topic'?' Todos os descendentes acompanham o tópico.':''}</div><p class="form-error" role="alert"></p></div>${footer('Confirmar movimento')}</form>`;
    } else if(type==='archive') {
      const s=model.stats(id),topicCount=model.descendants(id).filter(x=>model.active(x.id)).length;
      html=`<form data-form="archive">${modalHeader('Arquivar '+labelFor(item).toLowerCase(),'Você pode restaurar este conteúdo depois.','archive')}<div class="modal-body"><div class="path-block">${esc(model.path(id))}</div><p class="small">${item.kind==='lesson'?'Esta aula':`Este agrupamento${topicCount?' e '+topicCount+' subtópicos':''}${s.total?', com '+s.total+' aulas ativas':''}`} sairá do percurso e dos indicadores ativos.</p><div class="modal-callout danger">Os dados, vínculos e marcações serão preservados. Esta ação não exclui o conteúdo definitivamente.</div><p class="form-error" role="alert"></p></div>${footer('Arquivar conteúdo','danger','Arquivamento reversível')}</form>`;
    } else if(type==='restore') {
      html=`<form data-form="restore">${modalHeader('Restaurar conteúdo','O conteúdo volta ao seu lugar no percurso.','restore')}<div class="modal-body"><strong>${esc(item.name)}</strong><div class="path-block">${esc(model.path(id))}</div><div class="modal-callout">As marcações anteriores serão mantidas. Filhos arquivados individualmente continuarão no arquivo. Os indicadores serão recalculados.</div><p class="form-error" role="alert"></p></div>${footer('Restaurar conteúdo')}</form>`;
    } else if(type==='order') {
      const list=kind==='lesson'?model.lessons(id):kind==='area'?model.state.areas.filter(x=>model.active(x.id)):model.topics(id);modalState.order=list.map(x=>x.id);modalState.original=[...modalState.order];
      html=`<form data-form="order">${modalHeader('Organizar sequência','Ajuste a ordem sem alterar os registros.','order')}<div class="modal-body"><p class="muted small">${kind==='area'?'Áreas de estudo':esc(model.path(id))}</p><ul class="order-list" id="order-list">${orderItems()}</ul>${list.length?'':'<p class="muted small">Nenhum item para ordenar.</p>'}<p class="form-error" role="alert"></p></div>${footer('Salvar ordem')}</form>`;
    } else if(type==='search') {
      html=`${modalHeader('Buscar no percurso','Encontre áreas, disciplinas, subtópicos e aulas.','search')}<div class="modal-body"><label class="field"><span class="sr-only">Buscar conteúdo</span><input data-global-query placeholder="O que você quer encontrar?" autocomplete="off"></label><div id="global-results" class="search-results"><p class="muted small">Busque por nome. Exemplos: JavaScript, acessibilidade, agentes.</p></div></div>`;
    } else if(type==='lesson'||type==='archived-details') {
      const events=model.state.events.filter(x=>x.target===id).slice().reverse();
      html=`${modalHeader(labelFor(item),type==='lesson'?'Conteúdo do seu percurso':'Registro preservado',item.kind==='lesson'?'file':'folder')}<div class="modal-body"><h3>${esc(item.name)}</h3><div class="path-block">${esc(model.path(id))}</div>${item.source?`<p class="muted small">Fonte: ${esc(item.source)}</p>`:''}${type==='lesson'?`<div class="row"><span class="badge status">${item.done?'Concluída':'Pendente'}</span><span class="muted small">Conclusão manual e reversível.</span></div>`:`<div class="modal-callout">${model.blocker(id)?'Fora do percurso por ancestral arquivado: '+esc(model.blocker(id).name):'Este conteúdo tem arquivamento próprio.'}</div><h3>Histórico do item</h3>${events.length?`<ul class="event-list">${events.map(x=>`<li>${x.action}<small>${date(x.date)}</small></li>`).join('')}</ul>`:'<p class="muted small">Sem eventos individuais. A inatividade vem do agrupamento.</p>'}`}</div><footer class="modal-foot"><span></span><div class="row">${button('Fechar','close-modal')}${type==='lesson'?button('Editar aula','modal-edit',id,'primary','edit'):button('Restaurar','modal-restore',model.blocker(id)?.id||id,'primary','restore')}</div></footer>`;
    }
    const el=$('#modal');el.className=type==='preview'?'preview-drawer':type==='create'||type==='edit'?'editor-modal':type==='order'||type==='search'?'wide':'';el.innerHTML=html;if(!el.open)el.showModal();if(type==='create'||type==='edit')updateDraft();setTimeout(()=>(el.querySelector('input:not([type=radio]),textarea')||el.querySelector('button'))?.focus(),0);
  }
  function orderItems(){return modalState.order.map((id,i)=>`<li ${sortAttrs(model.get(id),'draft-order')}>${handle(model.get(id),true)}<span class="table-number">${String(i+1).padStart(2,'0')}</span><span class="order-name">${esc(model.get(id).name)}</span><button type="button" class="icon-btn outlined" data-action="order-up" data-id="${id}" aria-label="Subir ${esc(model.get(id).name)}" ${i===0?'disabled':''}>${icon('up')}</button><button type="button" class="icon-btn outlined" data-action="order-down" data-id="${id}" aria-label="Descer ${esc(model.get(id).name)}" ${i===modalState.order.length-1?'disabled':''}>${icon('down')}</button></li>`).join('');}
  function closeModal(force=false) {
    if(!force&&modalState?.dirty&&['create','edit','order','move'].includes(modalState.type)) {
      const d=$('#discard');d.innerHTML=`<div class="modal-head"><h2 id="discard-title">Descartar alterações?</h2></div><div class="modal-body"><p class="muted small">Você tem alterações que ainda não foram aplicadas. Pode continuar editando ou descartá-las.</p></div><div class="modal-foot">${button('Continuar editando','keep-editing')}${button('Descartar','discard-edits','','danger')}</div>`;d.showModal();return;
    }
    const previousModal=modalState;$('#modal').close();$('#modal').innerHTML='';modalState=null;
    const selector=opener?.action?`[data-action="${CSS.escape(opener.action)}"][data-id="${CSS.escape(opener.id||'')}"]`:null;
    const fallback=previousModal?.id?document.querySelector('[data-action=edit][data-id="'+CSS.escape(previousModal.id)+'"]')||document.querySelector('[data-action=menu][data-id="'+CSS.escape(previousModal.id)+'"]'):null;const focusTarget=selector&&$(selector)||fallback;if(focusTarget)focusTarget.focus({preventScroll:true});else focusHeading();
  }
  function applyStudyCompletion(id,done){try{const active=document.activeElement,selector=active?.matches('[data-study-complete]')?'[data-study-complete="'+CSS.escape(id)+'"]':'[data-action="study-complete"][data-id="'+CSS.escape(id)+'"]';commit(()=>model.setCompletion(id,done),done?'Aula concluída. Próxima indicação atualizada.':'Conclusão desmarcada. As marcações de revisão foram preservadas.');document.querySelector(selector)?.focus();}catch(error){toast(error.message);}}
  function applyStudyMark(id,flag,value){try{commit(()=>model.setStudyFlag(id,flag,value),flag==='review'?(value?'Conteúdo marcado para revisão.':'Marcação de revisão retirada.'):(value?'Material sinalizado.':'Marcação do material retirada.'));document.querySelector('[data-study-mark="'+flag+'"][data-id="'+CSS.escape(id)+'"]')?.focus();}catch(error){toast(error.message);}}
  function showStudyCreation(areaId){const area=model.get(areaId)?.kind==='area'?areaId:currentArea(),topics=model.state.topics.filter(x=>model.active(x.id)&&model.area(x.id)?.id===area);if(topics.length)showModal('create','','lesson',topics[0].id);else{toast('Crie uma disciplina nesta área antes de cadastrar a aula.');const first=model.state.areas.find(x=>model.active(x.id));if(first)navigate(href(first));else navigate('#/areas');}}
  function refreshFiltered() {
    const f=filters(),active=document.activeElement,selection=active?.selectionStart;
    render();const next=$('[data-filter="query"]');if(active?.matches('[data-filter="query"]')&&next){next.focus();if(selection!==null)next.setSelectionRange(selection,selection);}
    $('#announcer').textContent=$('.result-line')?.textContent||'Resultados atualizados';
  }
  function readEditor(form){const data=Object.fromEntries(new FormData(form));if(form.querySelector('#material-rows'))data.links=[...form.querySelectorAll('[data-material-row]')].map(x=>({label:x.querySelector('[data-link-label]').value,url:x.querySelector('[data-link-url]').value}));return data;}
  function updateDraft(){const form=$('#modal .editor-form');if(!form||!modalState)return;const data=readEditor(form),parent=data.parent||modalState.parent;$('#draft-preview').innerHTML=views.draft(data,modalState.editorKind,parent,model.get(modalState.id));if(modalState.type==='create'&&modalState.editorKind==='topic'){const name=model.get(parent)?.kind==='area'?'disciplina':'subtópico';$('#modal-title').textContent=(name==='subtópico'?'Novo ':'Nova ')+name;form.querySelector('button[type=submit]').innerHTML=icon('check')+'Criar '+name;}}
  function dragTip(){return `<div class="drag-tip">${icon('grip')}<span>${filters().sort==='name'?'A ordenação alfabética é somente visual. Volte à ordem do percurso para arrastar.':'Segure a alça para reorganizar. Arraste para um agrupamento na sidebar para mover.'}</span>${filters().sort==='name'?button('Usar ordem do percurso','restore-sort','','small'):''}<span class="keyboard-tip">Alt + ↑ ↓</span></div>`;}
  function displayDialog(){return `${modalHeader('Exibição dos blocos','Ajuste a leitura sem alterar seus registros.','panel')}<div class="modal-body display-options"><fieldset><legend>Espaçamento</legend><div class="display-density">${[['comfortable','Confortável','Mais espaço para títulos e contexto.'],['compact','Compacto','Mais itens visíveis na mesma página.']].map(([value,label,hint])=>`<label><input type="radio" name="density" data-display="density" value="${value}" ${displaySettings.density===value?'checked':''}><span><strong>${label}</strong><small>${hint}</small></span></label>`).join('')}</div></fieldset><fieldset><legend>Informações nos blocos</legend>${[['summary','Descrição e resumo','Mostra o contexto de cada conteúdo.'],['progress','Progresso','Exibe os totais e a barra de conclusão.'],['path','Caminho do agrupamento','Identifica onde o conteúdo está organizado.'],['source','Fonte das aulas','Mostra a origem do material nas aulas.']].map(([key,label,hint])=>`<label class="display-toggle"><span><strong>${label}</strong><small>${hint}</small></span><input type="checkbox" data-display="${key}" ${displaySettings[key]?'checked':''}></label>`).join('')}</fieldset><p class="muted small">Essas opções mudam apenas a apresentação. Não arquivam nem retiram conteúdo do percurso.</p></div><footer class="modal-foot"><span class="muted small">Preferências aplicadas na prévia</span>${button('Concluir','close-modal','','primary')}</footer>`;}
  function setupDrag(){
    const announce=message=>{$('#announcer').textContent=message;};
    const applyDraft=(id,target,position)=>{const list=modalState.order;list.splice(list.indexOf(id),1);list.splice(list.indexOf(target)+(position==='after'?1:0),0,id);modalState.dirty=true;$('#order-list').innerHTML=orderItems();announce('Nova posição de '+model.get(id).name+': '+(list.indexOf(id)+1)+'. Salve a ordem para aplicar.');};
    new KaizenDragSort({
      enabled:handle=>handle.closest('[data-sort-group]')?.dataset.sortGroup==='draft-order'||filters().sort==='order',
      label:id=>model.get(id)?.name||'Conteúdo',announce,
      resolve:(source,element,x,y)=>{
        const target=element.closest('[data-sort-item]');
        if(target&&target.dataset.sortGroup===source.group&&target.dataset.sortItem!==source.id){const rect=target.getBoundingClientRect(),row=['TR','LI'].includes(target.tagName),position=(row?y<rect.top+rect.height/2:x<rect.left+rect.width/2)?'before':'after';return {kind:'sort',element:target,id:target.dataset.sortItem,position,message:position==='before'?'Inserir antes':'Inserir depois'};}
        const destination=element.closest('[data-drop-parent]');
        if(source.group!=='draft-order'&&destination&&model.destinations(source.id).some(x=>x.id===destination.dataset.dropParent)&&model.get(source.id).parent!==destination.dataset.dropParent)return {kind:'inside',element:destination,parent:destination.dataset.dropParent,message:'Mover para '+model.get(destination.dataset.dropParent).name};
        return null;
      },
      onDrop:(source,intent)=>{
        if(source.group==='draft-order'){applyDraft(source.id,intent.id,intent.position);return;}
        if(intent.kind==='inside'){showModal('move',source.id);const radio=$(`#modal input[name="destination"][value="${CSS.escape(intent.parent)}"]`);if(radio){radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}));}return;}
        try{commit(()=>model.place(source.id,intent.id,intent.position),'Sequência atualizada. Identidade e marcações preservadas.');announce('Conteúdo reordenado.');}catch(error){toast(error.message);}
      },
      onKeyboard:(id,offset,group)=>{
        if(group==='draft-order'){const at=modalState.order.indexOf(id),target=modalState.order[at+offset];if(target)applyDraft(id,target,offset<0?'before':'after');}
        else if(filters().sort==='order'){const before=model.siblings(id).indexOf(model.get(id));if(before+offset<0||before+offset>=model.siblings(id).length)return;commit(()=>model.reorder(id,offset),'Sequência atualizada pelo teclado.');announce('Nova posição: '+(before+offset+1));}
        document.querySelector(`[data-drag-handle="${CSS.escape(id)}"]`)?.focus();
      }
    });
  }
  document.addEventListener('input',event=>{
    const target=event.target;
    if(target.matches('[data-filter=query]')){filters().query=target.value;refreshFiltered();}
    if(target.closest('#modal')&&target.matches('input,textarea,select')&&modalState&&!target.matches('[data-destination-search],[data-global-query]'))modalState.dirty=true;
    if(target.closest('.editor-form'))updateDraft();
    if(target.matches('[data-destination-search]')){const q=KaizenDomain.normalize(target.value);document.querySelectorAll('[data-destination-name]').forEach(row=>row.hidden=!row.dataset.destinationName.includes(q));}
    if(target.matches('[data-global-query]')){
      const q=target.value.trim(),rows=q?model.search(q):[];
      $('#global-results').innerHTML=!q?'<p class="muted small">Digite para encontrar conteúdo no percurso.</p>':rows.length?`<p class="muted small">${rows.length===60?'Até 60':rows.length} resultados</p>${rows.map(x=>`<a class="search-result" href="${href(x)}" data-search-id="${x.id}">${icon(x.kind==='lesson'?'file':x.kind==='area'?'folder':'book')}<span><strong class="small">${esc(x.name)}</strong><small>${esc(model.path(x.id))}</small></span>${icon('right')}</a>`).join('')}`:'<p class="muted small">Nenhum resultado. Tente outra palavra.</p>';
    }
  });
  document.addEventListener('change',event=>{
    if(event.target.dataset.studyComplete){applyStudyCompletion(event.target.dataset.studyComplete,event.target.checked);return;}
    if(event.target.dataset.studyMark){applyStudyMark(event.target.dataset.id,event.target.dataset.studyMark,event.target.checked);return;}
    if(event.target.dataset.studyFilter){filters()[event.target.dataset.studyFilter]=event.target.checked;render();return;}
    if(event.target.matches('[data-study-area]')){navigate('#/'+route.type+'/'+(event.target.value||'all'));return;}
    if(event.target.dataset.filter){filters()[event.target.dataset.filter]=event.target.value;refreshFiltered();}
    if(event.target.closest('.editor-form'))updateDraft();
    if(event.target.dataset.display){displaySettings[event.target.dataset.display]=event.target.type==='checkbox'?event.target.checked:event.target.value;try{localStorage.setItem('kaizen-v11-display',JSON.stringify(displaySettings));}catch(_){}render();}
    if(event.target.name==='destination'){$('#move-path').textContent=model.path(event.target.value)+' / '+model.get(modalState.id).name;modalState.dirty=true;}
  });
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-preview-path],[data-open-preview-page]')){closeModal(true);return;}
    if(event.target.closest('[data-search-id]')){const id=event.target.closest('[data-search-id]').dataset.searchId;const item=model.get(id);closeModal(true);if(item.kind==='lesson'){event.preventDefault();navigate(href(item));}return;}
    const target=event.target.closest('[data-action]');
    if(!target){if(menu&&!event.target.closest('.menu-pop'))closeMenu();return;}
    const action=target.dataset.action,id=target.dataset.id||'',item=model.get(id);if(target.tagName==='A')event.preventDefault();
    if(action==='menu'){openMenu(target,id);return;}if(!action.startsWith('order-'))closeMenu();
    if(action==='study-complete'){applyStudyCompletion(id,!item.done);}
    else if(action==='study-review'){applyStudyMark(id,'review',!item.review);}
    else if(action==='study-continue'){const next=model.nextPending(id||currentArea());if(next)navigate(href(next));else{toast('Não há aulas pendentes nesta área. Você pode consultar as revisões.');navigate('#/reviews/'+(id||currentArea()||'all'));}}
    else if(action==='study-clear'){Object.assign(filters(),{query:'',completion:'',review:false,finish:false});render();}
    else if(action==='study-new'){showStudyCreation(id);}
    else if(action==='preview'||action==='preview-child'){showModal('preview',id);}
    else if(action==='display')showModal('display');
    else if(action==='add-material'){$('#material-rows').insertAdjacentHTML('beforeend',views.linkRow({},$('#material-rows').children.length));$('#materials-empty').hidden=true;modalState.dirty=true;updateDraft();}
    else if(action==='remove-material'){target.closest('[data-material-row]').remove();$('#materials-empty').hidden=$('#material-rows').children.length>0;modalState.dirty=true;updateDraft();}
    else if(action==='restore-sort'){filters().sort='order';render();}
    else if(action==='sidebar-toggle'){if(matchMedia('(max-width:800px)').matches)ui.mobile=!ui.mobile;else ui.collapsed=!ui.collapsed;render();$('[data-action=sidebar-toggle]')?.focus();}
    else if(action==='expand'){ui.expanded.has(id)?ui.expanded.delete(id):ui.expanded.add(id);render();$(`[data-action=expand][data-id="${id}"]`)?.focus();}
    else if(action==='new-area')showModal('create','','area');
    else if(action==='new-topic')showModal('create','','topic',id);
    else if(action==='new-lesson')showModal('create','','lesson',id);
    else if(action==='edit')showModal('edit',id);
    else if(['move','archive','restore','lesson','archived-details'].includes(action))showModal(action,id);
    else if(action==='order')showModal('order',id,ui.tab[id]==='lessons'||(!ui.tab[id]&&item?.kind==='topic'&&model.lessons(id).length)?'lesson':'topic');
    else if(action==='order-grip'){toast('Segure a alça para arrastar ou use Alt + setas.');}
    else if(action==='order-item')showModal('order',item.parent||'',item.kind==='area'?'area':item.kind==='lesson'?'lesson':'topic');
    else if(action==='order-up'||action==='order-down'){
      const list=modalState.order,at=list.indexOf(id),next=at+(action==='order-up'?-1:1);if(next>=0&&next<list.length){[list[at],list[next]]=[list[next],list[at]];modalState.dirty=true;$('#order-list').innerHTML=orderItems();$(`#order-list [data-action="${action}"][data-id="${id}"]:not(:disabled)`)?.focus();}
    }
    else if(action==='search')showModal('search');
    else if(action==='view-grid'||action==='view-list'){filters().view=action.slice(5);render();}
    else if(action==='clear-filter'){filters()[id]='';render();}
    else if(action==='clear-filters'){Object.assign(filters(),{query:'',level:'',kind:'',area:''});render();}
    else if(action.startsWith('tab-')){ui.tab[route.id]=action.slice(4);Object.assign(filters(),{query:'',level:''});render();$(`[data-action="${action}"]`)?.focus();}
    else if(action==='go-archive')navigate('#/archive');
    else if(action==='close-modal')closeModal();
    else if(action==='keep-editing')$('#discard').close();
    else if(action==='discard-edits'){$('#discard').close();closeModal(true);}
    else if(action==='modal-edit'){closeModal(true);showModal('edit',id);}
    else if(action==='modal-restore'){closeModal(true);showModal('restore',id);}
    else if(action==='undo'&&undo){model.state=JSON.parse(undo);undo=null;persist();if(['area','topic','lesson'].includes(route.type)&&!model.get(route.id)){const first=model.state.areas.find(x=>model.active(x.id));navigate(first?href(first):'#/areas');}else render();toast('Última alteração desfeita.');}
  });
  $('#modal').addEventListener('cancel',event=>{event.preventDefault();closeModal();});
  $('#modal').addEventListener('click',event=>{if(event.target===$('#modal')){const box=$('#modal').getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeModal();}});
  $('#modal').addEventListener('submit',event=>{
    event.preventDefault();if(!modalState)return;const data=readEditor(event.target),s={...modalState};
    try {
      const previous=JSON.stringify(model.state);let message='Alterações salvas na prévia.',next=null;
      if(s.type==='create'){const item=model.create(s.kind,data.parent||s.parent,data);next=href(item);message=labelFor(item)+(labelFor(item)==='Subtópico'?' criado':' criada')+' na prévia.';}
      else if(s.type==='edit')model.edit(s.id,data);
      else if(s.type==='move'){model.move(s.id,data.destination);message='Conteúdo movido. O caminho foi atualizado.';}
      else if(s.type==='archive'){const item=model.get(s.id);model.archive(s.id);message='Conteúdo arquivado. Você pode restaurá-lo a qualquer momento.';if(route.id===s.id)next=item.parent?href(model.get(item.parent)):'#/areas';}
      else if(s.type==='restore'){model.restore(s.id);message='Conteúdo restaurado com as marcações preservadas.';}
      else if(s.type==='order'){
        const list=s.kind==='lesson'?model.state.lessons:s.kind==='area'?model.state.areas:model.state.topics;
        const objects=s.order.map(id=>model.get(id));let pos=0;for(let i=0;i<list.length;i++)if(s.order.includes(list[i].id))list[i]=objects[pos++];message='Ordem do percurso atualizada.';
      }
      undo=previous;persist();closeModal(true);render();if(next)navigate(next);else focusHeading();toast(storageFailed?message+' Alteração mantida nesta sessão.':message,true);
    } catch(error) {const alert=$('#modal .form-error');if(alert)alert.textContent=error.message;}
  });
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!$('#modal').open)showModal('search');}
    if(event.key==='Escape'&&menu){event.preventDefault();closeMenu();}
    if(menu&&['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();const rows=[...menu.querySelectorAll('button')],i=rows.indexOf(document.activeElement);rows[event.key==='Home'?0:event.key==='End'?rows.length-1:(i+(event.key==='ArrowDown'?1:-1)+rows.length)%rows.length]?.focus();}
    const tab=event.target.closest('[role=tab]');if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const rows=[...tab.parentElement.querySelectorAll('[role=tab]')],i=rows.indexOf(tab),next=rows[event.key==='Home'?0:event.key==='End'?rows.length-1:(i+(event.key==='ArrowRight'?1:-1)+rows.length)%rows.length];next.click();}
  });
  window.addEventListener('hashchange',()=>{ui.mobile=false;render();window.scrollTo(0,0);focusHeading();});
  setupDrag();
  hoverPreview=new KaizenHoverPreview({content:id=>views.hover(model.get(id))});
  if(!location.hash)history.replaceState(null,'','#/area/web');
  render();
})();
