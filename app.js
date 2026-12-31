(function () {
  'use strict';
  const pages = window.REVIEW_PAGES;
  const evidence = window.REVIEW_EVIDENCE;
  const prefix = 'sookdal-review-2027-v01-';
  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pad = n => String(n).padStart(2, '0');
  function read(key) { try { return localStorage.getItem(prefix + key) || ''; } catch (_) { return ''; } }
  function persist(key, value) { try { localStorage.setItem(prefix + key, value); } catch (_) {} }

  function sheetImage(id, alt, caption = '', className = '') {
    return `<figure class="sheet-image ${className}"><img src="assets/${esc(id)}.jpg" alt="${esc(alt)}">${caption?`<figcaption>${esc(caption)}</figcaption>`:''}</figure>`;
  }
  function sheetTitle(p) {
    return `<div class="sheet-title"><h4>${esc(p.headline)}</h4><p class="sheet-subhead">${esc(p.subhead)}</p><p class="sheet-text">${esc(p.copy)}</p></div>`;
  }
  function blocks(features, className = '') {
    return `<div class="sheet-blocks ${className}">${features.map(f=>`<div class="sheet-block"><h5>${esc(f[0])}</h5><p>${esc(f[1])}</p></div>`).join('')}</div>`;
  }
  function steps(features, className = '') {
    return `<div class="sheet-steps ${className}">${features.map(f=>`<div class="sheet-step"><span>${esc(f[0])}</span><h5>${esc(f[1])}</h5><p>${esc(f[2])}</p></div>`).join('')}</div>`;
  }
  function metrics(p) {
    return `<div class="sheet-metrics">${p.metrics.map(m=>`<div class="sheet-metric"><strong>${esc(m[0])}</strong><b>${esc(m[1])}</b><span>${esc(m[2])}</span></div>`).join('')}</div>`;
  }
  function brochurePreview(p) {
    const title = sheetTitle(p);
    let body;
    switch (p.layout) {
      case 'cover':
        body=`<div class="cover-content"><img class="cover-logo" src="assets/brand-logo.jpg" alt="SOOKDAL · Premium Korean BBQ"><p class="cover-copy">${esc(p.copy)}</p><span class="cover-purpose">Master franchise opportunities</span></div>${sheetImage('tableside-grill','Beef grilled at the table','','cover-visual')}`;
        break;
      case 'story':
        body=`<div class="sheet-split story-split">${title}${sheetImage('meat-craft','Carefully selected beef','Brand imagery','portrait')}</div><div class="timeline">${p.features.map(f=>`<div><strong>${esc(f[0])}</strong><b>${esc(f[1])}</b><span>${esc(f[2])}</span></div>`).join('')}</div>`;
        break;
      case 'cuts':
        body=`${title}<div class="cut-grid">${p.features.map(f=>`<div class="cut-card">${sheetImage(f[2],f[0])}<h5>${esc(f[0])}</h5><p>${esc(f[1])}</p></div>`).join('')}</div>`;
        break;
      case 'menu':
        body=`${title}${blocks(p.features,'menu-blocks')}<div class="menu-photos">${p.menuPhotos.map(f=>sheetImage(f[0],f[1],f[1])).join('')}</div><div class="signature-strip"><h5>Signature menu selections</h5><div>${p.highlights.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>`;
        break;
      case 'service':
        body=`<div class="sheet-split service-split">${title}<div class="service-photos">${sheetImage('tableside-grill','Table-side grilling')}${sheetImage('flame-grill','Grilling over the flame')}</div></div>${steps(p.features,'service-steps')}`;
        break;
      case 'markets':
        body=`${title}<div class="market-photos">${sheetImage('thailand-frontage','Historical Thailand restaurant exterior','Thailand · archive')}${sheetImage('space-lounge','SOOKDAL interior design concept','Brand design concept')}</div><div class="market-grid">${p.features.map(f=>`<div><h5>${esc(f[0])}</h5><b>${esc(f[1])}</b><span>${esc(f[2])}</span></div>`).join('')}</div>`;
        break;
      case 'sales':
        body=`${title}<div class="sales-label">Selected overseas restaurant · calendar year 2024</div>${metrics(p)}${blocks(p.features,'sales-features')}`;
        break;
      case 'supply':
        body=`<div class="sheet-split supply-split">${title}${sheetImage('tableside-grill','The Korean BBQ table-side experience')}</div>${blocks(p.features,'supply-blocks')}<div class="local-supply"><h5>${esc(p.localSupply[0])}</h5><p>${esc(p.localSupply[1])}</p></div>`;
        break;
      case 'journey':
        body=`<div class="sheet-split journey-split">${title}${sheetImage('space-entry','Brand restaurant planning concept','Brand design concept')}</div>${steps(p.features,'journey-steps')}`;
        break;
      case 'formats':
        body=`${title}<div class="format-visual">${sheetImage('space-lounge','SOOKDAL design concept','Brand design concept')}</div><div class="format-grid">${p.features.map(f=>`<div class="format-card"><h5>${esc(f[0])}</h5><div class="format-area">${esc(f[1])}</div><b>${esc(f[2])}</b><p>${esc(f[3])}</p></div>`).join('')}</div><div class="format-scope"><b>Investment planning</b><div>${p.highlights.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>`;
        break;
      case 'contact':
        body=`<div class="sheet-split contact-split">${title}${sheetImage('space-exterior','SOOKDAL exterior design concept','Brand design concept')}</div>${steps(p.features,'contact-steps')}<a class="sheet-cta" href="${esc(p.cta[1])}" target="_blank" rel="noopener noreferrer">${esc(p.cta[0])} ↗</a>`;
        break;
      default: body=title;
    }
    return `<div class="brochure-sheet sheet-${esc(p.layout)}" lang="en">${p.layout==='cover'?'':`<div class="sheet-header"><span>SOOKDAL</span><span>${pad(p.n)} / 11</span></div>`}<div class="sheet-body">${body}</div>${p.footnote?`<div class="sheet-footnote">${esc(p.footnote)}</div>`:''}</div>`;
  }
  function koreanRows(p) {
    const features=p.ko.features || [];
    if(p.layout==='story'||p.layout==='markets'||p.layout==='service'||p.layout==='journey'||p.layout==='contact') {
      return features.map(f=>[`${f[0]} · ${f[1]}`,f[2]]);
    }
    if(p.layout==='formats') {
      return features.map(f=>[`${f[0]} · ${f[1]}`,`${f[2]} / ${f[3]}`]);
    }
    return features.map(f=>[f[0],f[1]]);
  }
  function koreanPreview(p) {
    const k=p.ko;
    const rows=koreanRows(p);
    const details=rows.length?`<dl class="ko-items">${rows.map(r=>`<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>`:'';
    const sales=k.metrics?`<p class="ko-small-label">${esc(k.salesLabel)}</p><div class="ko-metrics">${k.metrics.map(m=>`<div><strong>${esc(m[0])}</strong><b>${esc(m[1])}</b><span>${esc(m[2])}</span></div>`).join('')}</div>`:'';
    const highlights=k.highlights?`<div class="ko-extra"><b>${esc(k.highlightsLabel||'시그니처 메뉴 예시')}</b><p>${k.highlights.map(esc).join(' · ')}</p></div>`:'';
    const local=k.localSupply?`<div class="ko-extra"><b>${esc(k.localSupply[0])}</b><p>${esc(k.localSupply[1])}</p></div>`:'';
    const captions=k.captions?`<p class="ko-caption">이미지 표기 · ${k.captions.map(esc).join(' / ')}</p>`:'';
    const action=k.cta?`<p class="ko-caption">${esc(k.cta)} ↗</p>`:'';
    return `<section class="korean-copy" lang="ko" aria-label="${pad(p.n)}페이지 TO BE 한글본"><div class="ko-label">TO BE · 한글본</div><h3>${esc(k.headline)}</h3><p class="ko-subhead">${esc(k.subhead)}</p><p class="ko-body">${esc(k.copy)}</p>${k.purpose?`<p class="ko-small-label">${esc(k.purpose)}</p>`:''}${sales}${details}${highlights}${local}${captions}${action}${k.footnote?`<p class="ko-footnote">${esc(k.footnote)}</p>`:''}</section>`;
  }
  function renderPage(p) {
    const num = pad(p.n);
    return `<article class="review-page" id="p${num}">
      <header class="page-intro"><h2><span>${num}</span> ${esc(p.nav)}</h2><span class="original-ref">${esc(p.old)}</span></header>
      <div class="review-change"><div><h3>AS IS</h3><p>${esc(p.reviewBefore)}</p></div><div><h3>TO BE</h3><p>${esc(p.reviewAfter)}</p></div></div>
      <div class="spread-wrap">${brochurePreview(p)}${koreanPreview(p)}</div>
      <details class="page-feedback"><summary>검토 의견</summary><textarea class="note-input" data-page="${num}" rows="3" aria-label="${num}페이지 의견" placeholder="검토 의견 (현재 브라우저에 저장)"></textarea></details>
    </article>`;
  }
  document.getElementById('pageNav').innerHTML=pages.map(p=>`<a href="#p${pad(p.n)}"><span>${pad(p.n)}</span> ${esc(p.nav)}</a>`).join('');
  document.getElementById('pageList').innerHTML=pages.map(renderPage).join('');
  document.getElementById('evidenceBody').innerHTML=evidence.map(e=>`<tr id="${esc(e.id)}"><td>${esc(e.date)}</td><td>${esc(e.claim)}</td><td><strong>${esc(e.type)}</strong><br>${esc(e.reason)}</td><td>${e.sources.length?e.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])} ↗</a>`).join(''):'회사 제공 정보'}</td></tr>`).join('');
  const inputs=[...document.querySelectorAll('.note-input')];
  inputs.forEach(el=>{el.value=read('note-'+el.dataset.page);el.addEventListener('input',()=>persist('note-'+el.dataset.page,el.value));});
  function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>{el.hidden=true;},2400);}
  async function copyNotes(){
    const lines=['숙달 해외 MF 브로셔 변경안 | 검토 의견'];
    pages.forEach(p=>{const k=pad(p.n);const status=read('status-'+k);const note=inputs.find(x=>x.dataset.page===k).value.trim();if(status||note)lines.push(`${k}. ${p.nav}${status?' — '+status:''}${note?'\n   '+note:''}`);});
    if(lines.length===1){toast('작성한 의견이 없습니다.');return;}
    try{await navigator.clipboard.writeText(lines.join('\n'));}catch(_){const t=document.createElement('textarea');t.value=lines.join('\n');document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok){toast('클립보드에 복사할 수 없습니다. 브라우저 권한을 확인해 주세요.');return;}}
    toast('페이지별 검토 의견을 복사했습니다.');
  }
  document.getElementById('copyNotes').addEventListener('click',copyNotes);
  document.getElementById('printPage').addEventListener('click',()=>window.print());
  const previewButton = document.getElementById('previewMode');
  const koreanButton = document.getElementById('koreanMode');
  function setView(showing, scroll) {
    document.body.classList.toggle('brochure-mode',showing);
    previewButton.setAttribute('aria-pressed', String(showing));
    previewButton.textContent = showing ? '변경안 보기' : '브로셔만 보기';
    if(scroll)document.getElementById('pages').scrollIntoView({block:'start'});
  }
  function setKorean(showing) {
    document.body.classList.toggle('hide-korean',!showing);
    koreanButton.setAttribute('aria-pressed',String(showing));
    koreanButton.textContent=showing?'한글 숨기기':'한글 보기';
  }
  const params=new URLSearchParams(window.location.search);
  const initialBrochure=params.get('view')==='brochure';
  setView(initialBrochure,false);
  setKorean(params.has('lang')?params.get('lang')==='ko':!initialBrochure);
  previewButton.addEventListener('click', () => {
    const showing = !document.body.classList.contains('brochure-mode');
    const url = new URL(window.location.href);
    if(showing)url.searchParams.set('view','brochure');else url.searchParams.delete('view');
    url.searchParams.delete('lang');
    url.hash='';
    window.history.replaceState(null,'',url.href);
    setView(showing,true);
    setKorean(!showing);
  });
  koreanButton.addEventListener('click',()=>{
    const showing=document.body.classList.contains('hide-korean');
    const url=new URL(window.location.href);
    url.searchParams.set('lang',showing?'ko':'en');
    window.history.replaceState(null,'',url.href);
    setKorean(showing);
  });
  const navs=[...document.querySelectorAll('#pageNav a')];
  const cards=[...document.querySelectorAll('.review-page')];
  if('IntersectionObserver' in window){const ob=new IntersectionObserver(entries=>{entries.filter(e=>e.isIntersecting).forEach(e=>{navs.forEach(a=>a.setAttribute('aria-current',String(a.getAttribute('href')==='#'+e.target.id)));});},{rootMargin:'-13% 0px -64% 0px',threshold:0});cards.forEach(c=>ob.observe(c));}
})();

