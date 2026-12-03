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
    trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
    edit:'<path d="m16 3 5 5-12 12-6 1 1-6L16 3ZM14 5l5 5"/>',move:'<path d="M4 5h7M4 12h13M4 19h7m3-11 4 4-4 4"/>',
    order:'<path d="M8 3v18m-4-4 4 4 4-4M15 5h6M15 10h4M15 15h2"/>',list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.01M3 12h.01M3 19h.01"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',restore:'<path d="M3 10a9 9 0 1 1 2 8M3 3v7h7"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',
    code:'<path d="m8 5-7 7 7 7m8-14 7 7-7 7m-3-16-2 18"/>',file:'<path d="M14 2H5v20h14V7l-5-5ZM14 2v6h5M8 13h8M8 17h5"/>',
    panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',spark:'<path d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>'
  };
  Object.assign(icons,{grip:'<circle cx="8" cy="5" r="1"/><circle cx="16" cy="5" r="1"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/><circle cx="8" cy="19" r="1"/><circle cx="16" cy="19" r="1"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',link:'<path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',external:'<path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7"/>'});
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.folder}</svg>`;
  const button = (label, action, id = '', style = '', symbol = '') => `<button type="button" class="btn ${style}" data-action="${action}" data-id="${esc(id)}">${symbol ? icon(symbol) : ''}${esc(label)}</button>`;
  const iconButton = (label, action, id = '', symbol = 'more', extra = '') => `<button type="button" class="icon-btn ${extra}" aria-label="${esc(label)}" data-action="${action}" data-id="${esc(id)}">${icon(symbol)}</button>`;
  const storageKey = 'kaizen-v11-study';
  let saved;
  try { const candidate = JSON.parse(localStorage.getItem(storageKey)||localStorage.getItem('kaizen-spec001-v2')); if (candidate?.version === 2 && ['areas','topics','lessons','projects','events'].every(k => Array.isArray(candidate[k]))) saved = candidate; } catch (_) {}
  const model = new KaizenDomain.Model(saved || window.KaizenSeed);
  const isLocked = item => !!item && item.kind !== 'area' && model.area(item.id)?.id === 'web';
  const ui = {page:{},tab:{},mobile:false,collapsed:false};
  let route, modalState = null, menu = null, toastTimer, undo = null, opener = null, storageFailed = false, hoverPreview = null;
  function display(){return {summary:true,progress:true,path:false,source:true};}
  const levelClass = x => ({'Básico':'basic','Intermediário':'intermediate','Avançado':'advanced'}[x] || 'neutral');
  const badge = x => `<span class="badge ${levelClass(x)}">${esc(x || 'Sem nível')}</span>`;
  const stateBadge = id => { const s = model.stats(id); return `<span class="badge ${s.status === 'Concluído' ? 'done' : 'status'}">${s.total ? esc(s.status) : 'Sem aulas'}</span>`; };
  const labelFor = item => item?.kind === 'area' ? 'Área' : item?.kind === 'lesson' ? 'Aula' : model.get(item?.parent)?.kind === 'area' ? 'Disciplina' : 'Subtópico';
  const href = item => item.kind === 'area' ? '#/area/' + encodeURIComponent(item.id) : item.kind==='lesson'?'#/lesson/'+encodeURIComponent(item.id):'#/topic/'+encodeURIComponent(item.id);
  const date = raw => raw ? new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(raw)) : '—';
  const views=KaizenViews({model,esc,icon,button,iconButton,badge,href,labelFor,date,display,isLocked});
  const studies=KaizenStudyViews({model,esc,icon,button,iconButton,badge,href,display,filters});
  function parseRoute() { const parts = location.hash.replace(/^#\/?/,'').split('/'); const type=parts[0] || 'area'; if(!['areas','area','topic','lesson'].includes(type)){history.replaceState(null,'','#/areas');return {type:'areas',id:'web'};} return {type,id:decodeURIComponent(parts[1] || 'web')}; }
  function filters() { const key = location.hash; return ui.page[key] ||= {query:'',level:'',completion:''}; }
  function navigate(hash) { closeMenu(); if (location.hash === hash) { render(); focusHeading(); } else location.hash = hash; }
  function focusHeading() { const h = $('#content h1'); if (h) { h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); h.addEventListener('blur',() => h.removeAttribute('tabindex'),{once:true}); } }
  function persist() { try { localStorage.setItem(storageKey,JSON.stringify(model.state)); storageFailed=false; } catch (_) { storageFailed=true; } }
  function toast(message, canUndo = false, duration = 7000) { clearTimeout(toastTimer); const el=$('#toast'); el.hidden=false; el.innerHTML=`${icon('check')}<span>${esc(message)}</span>${canUndo ? button('Desfazer','undo','','small') : ''}`; toastTimer=setTimeout(() => {el.hidden=true;undo=null;},duration); }
  function commit(change, message, canUndo = true) { const previous=JSON.stringify(model.state); change(); if (canUndo) undo=previous; persist(); render(); toast(storageFailed ? message+' Alteração mantida nesta sessão.' : message,canUndo); }
  function breadcrumbs() {
    let entries=[{name:'Áreas',url:'#/areas'}];
    if (route.type === 'area' || route.type === 'topic' || route.type === 'lesson') entries.push(...model.chain(route.id).map(x => ({name:x.name,url:href(x)})));
    return entries.map((x,i) => `${i ? icon('right') : ''}${i === entries.length-1 ? `<span class="current">${esc(x.name)}</span>` : `<a href="${x.url}">${esc(x.name)}</a>`}`).join('');
  }
  function sidebar() {
    return `<aside class="sidebar ${ui.mobile?'mobile-open':''}" aria-label="Navegação principal"><a class="brand" href="#/areas"><span class="brand-mark">${icon('sprout')}</span><span class="nav-text">kaizen<span style="color:#8ca183">.</span></span></a><nav><div class="side-label nav-text">Organização</div><a class="side-link ${route.type==='areas'?'active':''}" href="#/areas">${icon('grid')}<span class="nav-text">Minhas áreas</span><span class="count nav-text">${model.state.areas.filter(x=>model.active(x.id)).length}</span></a></nav><div class="side-bottom"><div class="profile"><div class="avatar">MR</div><div class="nav-text"><strong style="font-size:11px">Mateus Rodrigues</strong><div class="muted" style="font-size:10px">Espaço pessoal</div></div></div></div></aside>`;
  }
  function metrics(id) {
    const item=model.get(id),s=model.stats(id),root=item?.kind==='area';
    const stat=(symbol,value,label)=>`<div class="overview-stat">${icon(symbol)}<div><div class="stat-value">${value}</div><div class="stat-label">${label}</div></div></div>`;
    return `<div class="overview">${stat('layers',model.topics(id).length,root?'Disciplinas':'Subtópicos')}<span class="separator"></span>${stat('book',s.total,'Aulas no percurso')}<span class="separator"></span>${stat('folder',model.projects(id).length,'Projetos preparados')}<div class="overview-note">${s.total ? 'Organização flexível. Estude na ordem que fizer sentido para você.' : 'Um espaço em branco para o seu próximo aprendizado.'}</div></div>`;
  }
  function toolbar(placeholder,level=true) {
    const f=filters();
    return `<div class="toolbar"><div class="filters"><label class="search-field"><span class="sr-only">${placeholder}</span>${icon('search')}<input class="control" data-filter="query" placeholder="${placeholder}" value="${esc(f.query)}" autocomplete="off"></label>${level?`<label><span class="sr-only">Filtrar por nível</span><select class="control" data-filter="level"><option value="">Todos os níveis</option>${['Básico','Intermediário','Avançado'].map(x=>`<option ${f.level===x?'selected':''}>${x}</option>`).join('')}</select></label>`:''}</div></div>`;
  }
  function chips() {
    const f=filters(),values=[['query',f.query&&'Busca: '+f.query],['level',f.level]];
    return values.some(x=>x[1])?`<div class="chips">${values.filter(x=>x[1]).map(([k,v])=>`<span class="chip">${esc(v)}<button type="button" data-action="clear-filter" data-id="${k}" aria-label="Remover filtro ${esc(v)}">${icon('close')}</button></span>`).join('')}${button('Limpar filtros','clear-filters','','ghost small')}</div>`:'';
  }
  function empty(title,description,action='clear-filters',label='Limpar filtros',id='') { return `<div class="empty-state">${icon('folder')}<h3>${esc(title)}</h3><p>${esc(description)}</p>${action?button(label,action,id,'',action==='clear-filters'?'close':'plus'):''}</div>`; }
  function card(item,index){return views.card(item,index);}
  function topicCollection(rows,parent) {
    const shown=model.filter(rows,filters());
    let content;
    if(!shown.length)content=rows.length?empty('Nenhum resultado por aqui','Tente outro nome ou ajuste os filtros.'):empty('Seu percurso começa aqui','Crie um agrupamento. Você pode adicionar as aulas depois.','new-topic','Criar '+(model.get(parent)?.kind==='area'?'disciplina':'subtópico'),parent);
    else content=`<div class="topic-grid">${shown.map(x=>card(x,rows.indexOf(x))).join('')}<button type="button" class="new-card" data-action="new-topic" data-id="${parent}">${icon('plus')}<strong>${model.get(parent)?.kind==='area'?'Nova disciplina':'Novo subtópico'}</strong><span>Um novo passo no seu percurso</span></button></div>`;
    return `<div class="result-line"><span>${shown.length} de ${rows.length} ${model.get(parent)?.kind==='area'?'disciplinas':'subtópicos'}</span></div>${parent==='web'?`<div class="locked-notice">${icon('lock')}<span>As categorias desta área estão bloqueadas.</span></div>`:''}${content}`;
  }
  function areasPage() {
    const rows=model.state.areas.filter(x=>model.active(x.id)),shown=model.filter(rows,{query:filters().query});
    return `<div class="page-title"><div><h1>Minhas áreas</h1></div>${button('Nova área','new-area','','primary','plus')}</div>${chips()}${shown.length?`<div class="topic-grid area-grid">${shown.map((x,i)=>card(x,i)).join('')}<button type="button" class="new-card" data-action="new-area">${icon('plus')}<strong>Nova área de estudo</strong><span>Abra espaço para aprender algo novo</span></button></div>`:empty(rows.length?'Nenhuma área encontrada':'O que você quer aprender?','Crie uma área para organizar seu aprendizado.',rows.length?'clear-filters':'new-area',rows.length?'Limpar filtros':'Criar área')}`;
  }
  function detailsPanel(item){return views.detailContent(item);}
  function areaPage(item) {
    const tab=ui.tab[item.id]||'topics';
    return `<div class="page-title"><div><div class="eyebrow">Área de estudo</div><h1>${esc(item.name)}</h1><p>${esc(item.description||'Crie disciplinas e organize o seu percurso de aprendizado.')}</p></div><div class="row">${iconButton('Ações da área','menu',item.id)}${button('Nova disciplina','new-topic',item.id,'primary','plus')}</div></div>${metrics(item.id)}<div class="tabs" role="tablist" aria-label="Conteúdo da área"><button role="tab" aria-selected="${tab==='topics'}" aria-controls="area-panel" id="area-topics" class="tab" data-action="tab-topics">Disciplinas <span class="badge">${model.topics(item.id).length}</span></button><button role="tab" aria-selected="${tab==='details'}" aria-controls="area-panel" id="area-details" class="tab" data-action="tab-details">Sobre a área</button></div><section id="area-panel" role="tabpanel" aria-labelledby="area-${tab==='topics'?'topics':'details'}">${tab==='topics'?`${toolbar('Buscar disciplina...')}${chips()}<div id="filtered-results">${topicCollection(model.topics(item.id),item.id)}</div>`:detailsPanel(item)}</section>`;
  }
  function lessonRows(rows){const f=filters();let shown=model.filter(rows,{query:f.query}).filter(x=>(!f.completion||(f.completion==='done'?x.done:!x.done)));const body=shown.length?studies.lessonCards(shown):empty(rows.length?'Nenhuma aula corresponde aos filtros':'Ainda não há aulas diretas',rows.length?'Ajuste os filtros ou consulte as demais aulas.':'Cadastre sua primeira aula neste tópico.',rows.length?'clear-filters':'new-lesson',rows.length?'Limpar filtros':'Nova aula',route.id);return `${studies.inlineFilters()}<div class="result-line"><span>${shown.length} de ${rows.length} aulas diretas</span><span>Conclusão manual e reversível</span></div>${body}`;}
  function topicPage(item) {
    const kids=model.topics(item.id),lessons=model.lessons(item.id),tab=ui.tab[item.id]||(lessons.length?'lessons':kids.length?'topics':'lessons');
    const tabs=[['lessons','Aulas diretas',lessons.length],['topics','Subtópicos',kids.length],['details','Detalhes',null]];
    return `<a class="back-link" href="${href(model.get(item.parent))}">${icon('left')}Voltar para ${esc(model.get(item.parent).name)}</a><div class="page-title"><div class="row" style="flex-wrap:nowrap"><span class="topic-heading-icon">${icon(item.id==='d15'?'spark':'book')}</span><div><div class="row" style="margin-bottom:8px"><span class="eyebrow">${labelFor(item)}</span>${badge(item.level)}</div><h1>${esc(item.name)}</h1></div></div><div class="row">${button('Editar tópico','edit',item.id,'','edit')}${iconButton('Ações do tópico','menu',item.id)}</div></div>${item.summary?`<p class="muted" style="margin:-10px 0 24px;max-width:750px;font-size:13px">${esc(item.summary)}</p>`:''}${metrics(item.id)}<div class="tabs" role="tablist" aria-label="Conteúdo do tópico">${tabs.map(([id,name,n])=>`<button role="tab" aria-selected="${tab===id}" aria-controls="topic-panel" id="topic-${id}" class="tab" data-action="tab-${id}">${name}${n!==null?`<span class="badge">${n}</span>`:''}</button>`).join('')}</div><section id="topic-panel" role="tabpanel" aria-labelledby="topic-${tab}">${tab==='details'?detailsPanel(item):`<div class="section-heading" style="margin-top:0"><h3>${tab==='topics'?'Agrupamentos deste tópico':'Conteúdo deste tópico'}</h3><div class="row">${button(tab==='topics'?'Novo subtópico':'Nova aula',tab==='topics'?'new-topic':'new-lesson',item.id,'primary small','plus')}</div></div>${toolbar(tab==='topics'?'Buscar subtópico...':'Buscar aula...',tab==='topics')}${chips()}<div id="filtered-results">${tab==='topics'?topicCollection(kids,item.id):lessonRows(lessons)}</div>`}</section>`;
  }
  function render() {
    hoverPreview?.close();
    route=parseRoute();
    const item=model.get(route.id);let content;
    if(route.type==='areas')content=areasPage();
    else if(isLocked(item))content=`<div class="locked-page"><span class="locked-page-icon">${icon('lock')}</span><div class="eyebrow">Conteúdo bloqueado</div><h1>${esc(item.name)}</h1><p>Esta categoria e suas aulas estão bloqueadas.</p><a class="btn" href="#/area/web">${icon('left')}Voltar para Desenvolvimento Web</a></div>`;
    else if(route.type==='lesson'&&item?.kind==='lesson'&&model.active(item.id))content=studies.lessonPage(item);
    else if(item&&model.active(item.id))content=route.type==='area'?areaPage(item):topicPage(item);
    else content=empty('Conteúdo não encontrado','Volte às suas áreas para continuar navegando.','','');
    $('#app').innerHTML=`<div class="app-shell ${ui.collapsed?'sidebar-collapsed':''}">${ui.mobile?'<div class="sidebar-backdrop" data-action="sidebar-toggle"></div>':''}${sidebar()}<div class="workspace-main"><header class="topbar"><div class="row" style="flex-wrap:nowrap;min-width:0">${iconButton('Alternar sidebar','sidebar-toggle','','panel')}<nav class="breadcrumb" aria-label="Caminho de navegação">${breadcrumbs()}</nav></div><div class="top-actions"><div class="avatar" aria-label="Espaço de Mateus Rodrigues">MR</div></div></header><main class="content" id="content">${content}${storageFailed?'<p class="storage-notice">Armazenamento indisponível. As alterações desta prévia estão mantidas apenas na sessão atual.</p>':''}</main></div></div>`;
  }
  function closeMenu() { if(menu){menu.remove();menu=null;} }
  function openMenu(target,id) {
    closeMenu();const item=model.get(id),isArea=item.kind==='area';menu=document.createElement('div');menu.className='menu-pop';menu.setAttribute('role','menu');menu.setAttribute('aria-label','Ações de '+item.name);
    const entry=(label,action,symbol,cls='')=>`<button type="button" role="menuitem" class="${cls}" data-action="${action}" data-id="${id}">${icon(symbol)}${label}</button>`;
    menu.innerHTML=`${!isArea?entry('Pré-visualizar','preview','eye'):''}${entry('Editar','edit','edit')}${isArea?'<hr>'+entry('Excluir área','delete-area','trash','destructive'):entry('Mover para...','move','move')}`;document.body.append(menu);
    const box=target.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(box.right-190,window.innerWidth-198))+'px';menu.style.top=Math.min(box.bottom+5,window.innerHeight-menu.offsetHeight-8)+'px';menu.querySelector('button').focus();
  }
  function modalHeader(title,sub,symbol='edit') {return `<header class="modal-head"><div><div class="row"><span class="topic-symbol" style="width:30px;height:30px">${icon(symbol)}</span><h2 id="modal-title">${esc(title)}</h2></div>${sub?`<p>${esc(sub)}</p>`:''}</div>${iconButton('Fechar modal','close-modal','','close')}</header>`;}
  function field(label,name,value='',type='input',optional=false) { return `<label class="field"><span>${label}${optional?' <span class="optional">Opcional</span>':''}</span>${type==='textarea'?`<textarea name="${name}" rows="3">${esc(value)}</textarea>`:`<input name="${name}" value="${esc(value)}" ${optional?'':'required'} autocomplete="off">`}</label>`; }
  function footer(label='Salvar alterações',style='primary',hint='Alterações nesta prévia') {return `<footer class="modal-foot"><span class="muted small">${hint}</span><div class="row">${button('Cancelar','close-modal')}<button type="submit" class="btn ${style}">${esc(label)}</button></div></footer>`;}
  function showModal(type,id='',kind='',parent='') {
    if(type==='preview'&&model.get(id)?.kind==='area')return;
    if(type==='delete-area'&&(model.get(id)?.kind!=='area'||!model.active(id))){toast('Esta área não está disponível.');return;}
    hoverPreview?.close();
    if(isLocked(model.get(id)) && ['preview','lesson','edit','move'].includes(type)){toast('Este conteúdo está bloqueado.');return;}
    if(type==='lesson')type='preview';
    closeMenu();opener={action:document.activeElement?.dataset.action,id:document.activeElement?.dataset.id};
    modalState={type,id,kind,parent,dirty:false};const item=model.get(id);let html='';
    if(type==='create'||type==='edit') {
      const isEdit=type==='edit',actual=isEdit?item.kind:kind,where=isEdit?item.parent:parent;
      modalState.editorKind=actual;modalState.parent=where;
      html=views.editor(isEdit?item:null,actual,where,isEdit);
    } else if(type==='delete-area') {
      const related=model.all().filter(x=>model.chain(x.id).some(parent=>parent.id===id)),ids=new Set(related.map(x=>x.id));
      const count=(total,label)=>`<div><strong>${total}</strong><span>${label}</span></div>`;
      html=`<form data-form="delete-area">${modalHeader('Excluir área?','','trash')}<div class="modal-body delete-area-body"><p class="delete-area-name">${esc(item.name)}</p><p id="delete-area-description">A área e todos os seus conteúdos serão excluídos, incluindo os itens arquivados.</p><div class="delete-area-counts">${count(related.filter(x=>x.kind==='lesson').length,'Aulas')}${count(related.filter(x=>x.kind==='topic'&&x.parent===id).length,'Disciplinas')}${count(model.state.projects.filter(x=>ids.has(x.parent)).length,'Projetos')}</div><p class="delete-area-undo">Após excluir, você terá 20 segundos para desfazer.</p><div class="form-error" role="alert"></div></div><footer class="modal-foot">${button('Cancelar','close-modal')}<button type="submit" class="btn danger">${icon('trash')}Excluir área</button></footer></form>`;
    } else if(type==='preview'){html=views.preview(item);
    } else if(type==='move') {
      const destinations=model.destinations(id);modalState.destination=item.parent;
      html=`<form data-form="move">${modalHeader('Mover '+labelFor(item).toLowerCase(),'Escolha um destino dentro da mesma área.','move')}<div class="modal-body"><div><div class="location-label">MOVENDO</div><strong class="small">${esc(item.name)}</strong><div class="muted small" style="margin-top:5px">De: ${esc(model.path(item.parent))}</div></div><label class="field">Buscar destino<input data-destination-search placeholder="Nome do agrupamento..." autocomplete="off"></label><div class="destination-list" role="radiogroup" aria-label="Destino do conteúdo">${destinations.map(x=>`<label class="destination-item" data-destination-name="${esc(KaizenDomain.normalize(model.path(x.id)))}"><input type="radio" name="destination" value="${x.id}" ${x.id===item.parent?'checked':''}><span>${esc(x.name)}<small>${esc(model.path(x.id))}</small></span></label>`).join('')}</div><div class="move-preview"><div class="location-label">NOVO CAMINHO</div><div class="path-block" id="move-path">${esc(model.path(item.parent)+' / '+item.name)}</div></div><div class="modal-callout">O conteúdo será colocado no fim da sequência. Identidade, marcações e vínculos são preservados.${item.kind==='topic'?' Todos os descendentes acompanham o tópico.':''}</div><p class="form-error" role="alert"></p></div>${footer('Confirmar movimento')}</form>`;
    }
    const el=$('#modal');el.className=type==='preview'?'preview-drawer':type==='create'||type==='edit'?'editor-modal':type==='delete-area'?'delete-area-dialog':'';el.innerHTML=html;if(type==='delete-area')el.setAttribute('aria-describedby','delete-area-description');else el.removeAttribute('aria-describedby');if(!el.open)el.showModal();if(type==='create'||type==='edit')updateDraft();setTimeout(()=>(type==='delete-area'?el.querySelector('.modal-foot [data-action=close-modal]'):el.querySelector('input:not([type=radio]),textarea')||el.querySelector('button'))?.focus(),0);
  }
  function closeModal(force=false) {
    if(!force&&modalState?.dirty&&['create','edit','move'].includes(modalState.type)) {
      const d=$('#discard');d.innerHTML=`<div class="modal-head"><h2 id="discard-title">Descartar alterações?</h2></div><div class="modal-body"><p class="muted small">Você tem alterações que ainda não foram aplicadas. Pode continuar editando ou descartá-las.</p></div><div class="modal-foot">${button('Continuar editando','keep-editing')}${button('Descartar','discard-edits','','danger')}</div>`;d.showModal();return;
    }
    const previousModal=modalState;$('#modal').close();$('#modal').innerHTML='';modalState=null;
    const selector=opener?.action?`[data-action="${CSS.escape(opener.action)}"][data-id="${CSS.escape(opener.id||'')}"]`:null;
    const fallback=previousModal?.id?document.querySelector('[data-action=edit][data-id="'+CSS.escape(previousModal.id)+'"]')||document.querySelector('[data-action=menu][data-id="'+CSS.escape(previousModal.id)+'"]'):null;const focusTarget=selector&&$(selector)||fallback;if(focusTarget)focusTarget.focus({preventScroll:true});else focusHeading();
  }
  function applyStudyCompletion(id,done){try{const active=document.activeElement,selector=active?.matches('[data-study-complete]')?'[data-study-complete="'+CSS.escape(id)+'"]':'[data-action="study-complete"][data-id="'+CSS.escape(id)+'"]';commit(()=>model.setCompletion(id,done),done?'Aula concluída.':'Conclusão desmarcada.');document.querySelector(selector)?.focus();}catch(error){toast(error.message);}}
  function refreshFiltered() {
    const f=filters(),active=document.activeElement,selection=active?.selectionStart;
    render();const next=$('[data-filter="query"]');if(active?.matches('[data-filter="query"]')&&next){next.focus();if(selection!==null)next.setSelectionRange(selection,selection);}
    $('#announcer').textContent=$('.result-line')?.textContent||'Resultados atualizados';
  }
  function readEditor(form){const data=Object.fromEntries(new FormData(form));if(form.querySelector('#material-rows'))data.links=[...form.querySelectorAll('[data-material-row]')].map(x=>({label:x.querySelector('[data-link-label]').value,url:x.querySelector('[data-link-url]').value}));return data;}
  function updateDraft(){const form=$('#modal .editor-form');if(!form||!modalState)return;const data=readEditor(form),parent=data.parent||modalState.parent;$('#draft-preview').innerHTML=views.draft(data,modalState.editorKind,parent,model.get(modalState.id));if(modalState.type==='create'&&modalState.editorKind==='topic'){const name=model.get(parent)?.kind==='area'?'disciplina':'subtópico';$('#modal-title').textContent=(name==='subtópico'?'Novo ':'Nova ')+name;form.querySelector('button[type=submit]').innerHTML=icon('check')+'Criar '+name;}}
  document.addEventListener('input',event=>{
    const target=event.target;
    if(target.matches('[data-filter=query]')){filters().query=target.value;refreshFiltered();}
    if(target.closest('#modal')&&target.matches('input,textarea,select')&&modalState&&!target.matches('[data-destination-search]'))modalState.dirty=true;
    if(target.closest('.editor-form'))updateDraft();
    if(target.matches('[data-destination-search]')){const q=KaizenDomain.normalize(target.value);document.querySelectorAll('[data-destination-name]').forEach(row=>row.hidden=!row.dataset.destinationName.includes(q));}
  });
  document.addEventListener('change',event=>{
    if(event.target.dataset.studyComplete){applyStudyCompletion(event.target.dataset.studyComplete,event.target.checked);return;}
    if(event.target.dataset.filter){filters()[event.target.dataset.filter]=event.target.value;refreshFiltered();}
    if(event.target.closest('.editor-form'))updateDraft();
    if(event.target.name==='destination'){$('#move-path').textContent=model.path(event.target.value)+' / '+model.get(modalState.id).name;modalState.dirty=true;}
  });
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-preview-path],[data-open-preview-page]')){closeModal(true);return;}
    const areaCard=event.target.closest('[data-area-card]');
    if(areaCard&&!event.target.closest('a,button,input,select,textarea')){navigate(areaCard.dataset.areaCard);return;}
    const target=event.target.closest('[data-action]');
    if(!target){if(menu&&!event.target.closest('.menu-pop'))closeMenu();return;}
    const action=target.dataset.action,id=target.dataset.id||'',item=model.get(id);if(target.tagName==='A')event.preventDefault();
    if(action==='menu'){openMenu(target,id);return;}closeMenu();
    if(action==='study-complete'){applyStudyCompletion(id,!item.done);}
    else if(action==='preview'||action==='preview-child'){showModal('preview',id);}
    else if(action==='add-material'){$('#material-rows').insertAdjacentHTML('beforeend',views.linkRow({},$('#material-rows').children.length));$('#materials-empty').hidden=true;modalState.dirty=true;updateDraft();}
    else if(action==='remove-material'){target.closest('[data-material-row]').remove();$('#materials-empty').hidden=$('#material-rows').children.length>0;modalState.dirty=true;updateDraft();}
    else if(action==='sidebar-toggle'){if(matchMedia('(max-width:800px)').matches)ui.mobile=!ui.mobile;else ui.collapsed=!ui.collapsed;render();$('[data-action=sidebar-toggle]')?.focus();}
    else if(action==='new-area')showModal('create','','area');
    else if(action==='new-topic')showModal('create','','topic',id);
    else if(action==='new-lesson')showModal('create','','lesson',id);
    else if(action==='edit')showModal('edit',id);
    else if(action==='delete-area')showModal('delete-area',id);
    else if(action==='move')showModal(action,id);
    else if(action==='clear-filter'){filters()[id]='';render();}
    else if(action==='clear-filters'){Object.assign(filters(),{query:'',level:'',completion:''});render();}
    else if(action.startsWith('tab-')){ui.tab[route.id]=action.slice(4);Object.assign(filters(),{query:'',level:''});render();$(`[data-action="${action}"]`)?.focus();}
    else if(action==='close-modal')closeModal();
    else if(action==='keep-editing')$('#discard').close();
    else if(action==='discard-edits'){$('#discard').close();closeModal(true);}
    else if(action==='modal-edit'){closeModal(true);showModal('edit',id);}
    else if(action==='undo'&&undo){model.state=JSON.parse(undo);undo=null;persist();if(['area','topic','lesson'].includes(route.type)&&!model.get(route.id)){const first=model.state.areas.find(x=>model.active(x.id));navigate(first?href(first):'#/areas');}else render();toast('Última alteração desfeita.');}
  });
  $('#modal').addEventListener('cancel',event=>{event.preventDefault();closeModal();});
  $('#modal').addEventListener('click',event=>{if(event.target===$('#modal')){const box=$('#modal').getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeModal();}});
  $('#modal').addEventListener('submit',event=>{
    event.preventDefault();if(!modalState)return;const data=readEditor(event.target),s={...modalState};
    try {
      const previous=JSON.stringify(model.state);let message='Alterações salvas na prévia.',next=null;
      if(s.type==='create'){const item=model.create(s.kind,data.parent||s.parent,data);next=href(item);message=labelFor(item)+(labelFor(item)==='Subtópico'?' criado':' criada')+' na prévia.';}
      else if(s.type==='delete-area'){model.removeArea(s.id);next='#/areas';message='Área excluída.';}
      else if(s.type==='edit')model.edit(s.id,data);
      else if(s.type==='move'){model.move(s.id,data.destination);message='Conteúdo movido. O caminho foi atualizado.';}
      undo=previous;persist();closeModal(true);render();if(next)navigate(next);else focusHeading();toast(storageFailed?message+' Alteração mantida nesta sessão.':message,true,s.type==='delete-area'?20000:7000);
    } catch(error) {const alert=$('#modal .form-error');if(alert)alert.textContent=error.message;}
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menu){event.preventDefault();closeMenu();}
    if(menu&&['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();const rows=[...menu.querySelectorAll('button')],i=rows.indexOf(document.activeElement);rows[event.key==='Home'?0:event.key==='End'?rows.length-1:(i+(event.key==='ArrowDown'?1:-1)+rows.length)%rows.length]?.focus();}
    const tab=event.target.closest('[role=tab]');if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const rows=[...tab.parentElement.querySelectorAll('[role=tab]')],i=rows.indexOf(tab),next=rows[event.key==='Home'?0:event.key==='End'?rows.length-1:(i+(event.key==='ArrowRight'?1:-1)+rows.length)%rows.length];next.click();}
  });
  window.addEventListener('hashchange',()=>{ui.mobile=false;render();window.scrollTo(0,0);focusHeading();});
  hoverPreview=new KaizenHoverPreview({content:id=>views.hover(model.get(id))});
  if(!location.hash)history.replaceState(null,'','#/area/web');
  render();
})();
