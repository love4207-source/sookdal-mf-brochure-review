(function () {
  'use strict';
  const pages = window.REVIEW_PAGES;
  const evidence = window.REVIEW_EVIDENCE;
  const prefix = 'sookdal-review-2027-v01-';
  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = (items) => items.map(t => `<li>${esc(t)}</li>`).join('');
  const pad = n => String(n).padStart(2, '0');
  function read(key) { try { return localStorage.getItem(prefix + key) || ''; } catch (_) { return ''; } }
  function persist(key, value) { try { localStorage.setItem(prefix + key, value); } catch (_) {} }
  function photo(i) {return `<figure class="photo-card" tabindex="0" role="button" aria-label="${esc(i[1])} 자세히 보기" data-image="${esc(i[0])}" data-caption="${esc(i[1]+' · '+i[2]+' · 원본: '+(window.REVIEW_ASSET_ORIGINS[i[0]]||'보유 이미지'))}"><img loading="lazy" src="assets/${esc(i[0])}.jpg" alt="${esc(i[1])}"><figcaption><b>${esc(i[1])}</b><span>${esc(i[2])}</span><small class="asset-ref">원본: ${esc(window.REVIEW_ASSET_ORIGINS[i[0]] || "보유 이미지")}</small></figcaption></figure>`;}

  function sheetImage(id, alt, caption = '', className = '') {
    return `<figure class="sheet-image ${className}"><img loading="lazy" src="assets/${esc(id)}.jpg" alt="${esc(alt)}">${caption?`<figcaption>${esc(caption)}</figcaption>`:''}</figure>`;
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
        body=`${title}<div class="format-visual">${sheetImage('space-lounge','SOOKDAL design concept','Brand design concept')}</div><div class="format-grid">${p.features.map((f,i)=>`<div class="format-card"><h5>${esc(f[0])}</h5><div class="format-area">${esc(f[1])}</div><div class="format-scale"><i style="width:${i===0?'31':'100'}%"></i></div><b>${esc(f[2])}</b><p>${esc(f[3])}</p></div>`).join('')}</div><div class="format-scope"><b>Investment planning</b><div>${p.highlights.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>`;
        break;
      case 'contact':
        body=`<div class="sheet-split contact-split">${title}${sheetImage('space-exterior','SOOKDAL exterior design concept','Brand design concept')}</div>${steps(p.features,'contact-steps')}<a class="sheet-cta" href="${esc(p.cta[1])}" target="_blank" rel="noopener noreferrer">${esc(p.cta[0])} ↗</a>`;
        break;
      default: body=title;
    }
    return `<div class="brochure-sheet sheet-${esc(p.layout)}" lang="en">${p.layout==='cover'?'':`<div class="sheet-header"><span>SOOKDAL</span><span>${pad(p.n)} / 11</span></div>`}<div class="sheet-body">${body}</div>${p.footnote?`<div class="sheet-footnote">${esc(p.footnote)}</div>`:''}</div>`;
  }
  function renderPage(p) {
    const num = pad(p.n);
    const refs = (p.evidence || []).map(e=>`<a href="#${esc(e)}" title="웹 근거 ${esc(e)} 보기">${esc(e)}</a>`).join('');
    return `<article class="page-card" id="p${num}" data-section="${esc(p.section)}">
      <div class="page-head"><div class="page-number">${num}</div><div class="page-heading"><div class="category">${p.section==='brand'?'PART 01 · BRAND':'PART 02 · MASTER FRANCHISE'}</div><h3>${esc(p.title)}</h3><p>${esc(p.korean)}</p></div><div class="mapping"><strong>${esc(p.old)}</strong>${esc(p.request)}</div></div>
      <div class="compare"><div class="before"><div class="compare-label">BEFORE · 기존 원본</div><h4 class="before-title">${esc(p.beforeTitle)}</h4><ul>${list(p.before)}</ul><p class="old-ref">${esc(p.old)}에서 통합·이동</p></div><div class="arrow" aria-hidden="true">→</div><div class="after"><div class="compare-label after-label">TO BE · 개편 제안</div><p class="after-guide">${esc(p.after)}</p><p class="composition"><strong>레이아웃 및 편집 방향</strong>${esc(p.composition)}</p></div></div>
      <div class="spread-wrap"><div class="block-hdr spread-label"><h4>TO BE · 브로셔 지면 미리보기</h4><small>영문 문구와 이미지 배치 · 검토용</small></div>${brochurePreview(p)}${p.metricNote?`<p class="preview-note">${esc(p.metricNote)}</p>`:''}</div>
      <div class="images-block"><div class="block-hdr"><h4>실제 보유 이미지 후보</h4><small>클릭하면 확대 · 최종 사진은 별도 확인</small></div><div class="gallery">${p.images.map(photo).join('')}</div></div>
      <div class="review-block"><div class="ready"><h4>보유 자료로 반영한 내용</h4><ul>${list(p.ready)}</ul></div><div class="needs"><h4>추가 확보·확인할 자료</h4><ul>${list(p.needs)}</ul></div><div class="decision"><h4>협의할 내용</h4><p>${esc(p.decision)}</p>${refs?`<div class="decision-links">${refs}</div>`:''}<label><span class="skip">${num} 페이지 검토 결과</span><select class="note-select" data-page="${num}"><option value="">미검토</option><option value="방향 동의">방향 동의</option><option value="수정 필요">수정 필요</option><option value="보류">보류</option></select></label><textarea class="note-input" data-page="${num}" rows="2" aria-label="${num}페이지 검토 의견" placeholder="검토 의견 (이 브라우저에만 저장)"></textarea></div></div>
    </article>`;
  }
  function navHtml(section) {return pages.filter(p=>p.section===section).map(p=>`<a class="nav-item" href="#p${pad(p.n)}"><span>${pad(p.n)}</span><span>${esc(p.title)}</span></a>`).join('');}
  document.getElementById('brandNav').innerHTML=navHtml('brand');
  document.getElementById('businessNav').innerHTML=navHtml('business');
  document.getElementById('pageList').innerHTML=pages.map(renderPage).join('');
  document.getElementById('evidenceBody').innerHTML=evidence.map(e=>`<tr id="${esc(e.id)}"><td><span class="evidence-id">${esc(e.id)}</span>${esc(e.date)}</td><td>${esc(e.claim)}</td><td><span class="evidence-pill ${e.type.includes('공개 문서')||e.type.includes('독립 매체')?'confirm':e.type.includes('보류')||e.type.includes('상충')||e.type.includes('미확인')||e.type.includes('회사 확인')?'warn':''}">${esc(e.type)}</span><br>${esc(e.reason)}</td><td>${e.sources.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])} ↗</a>`).join('')}</td></tr>`).join('');
  const selectors=[...document.querySelectorAll('.note-select')];
  const inputs=[...document.querySelectorAll('.note-input')];
  selectors.forEach(el=> {el.value=read('status-'+el.dataset.page);el.addEventListener('change',()=>{persist('status-'+el.dataset.page,el.value);progress();});});
  inputs.forEach(el=>{el.value=read('note-'+el.dataset.page);el.addEventListener('input',()=>persist('note-'+el.dataset.page,el.value));});
  function progress(){const count=selectors.filter(x=>x.value).length;document.getElementById('reviewProgress').textContent=`${count} / ${pages.length}`;document.getElementById('meterFill').style.width=`${count/pages.length*100}%`;}
  progress();
  function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>{el.hidden=true;},2400);}
  async function copyNotes(){
    const lines=['숙달 해외 MF 브로셔 개편 방향 | 페이지별 검토 의견'];
    pages.forEach(p=>{const k=pad(p.n);const status=selectors.find(x=>x.dataset.page===k).value;const note=inputs.find(x=>x.dataset.page===k).value.trim();lines.push(`${k}. ${p.title} — ${status||'미검토'}${note?'\n   '+note:''}`);});
    try{await navigator.clipboard.writeText(lines.join('\n'));}catch(_){const t=document.createElement('textarea');t.value=lines.join('\n');document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok){toast('클립보드에 복사할 수 없습니다. 브라우저 권한을 확인해 주세요.');return;}}
    toast('페이지별 검토 의견을 복사했습니다.');
  }
  document.getElementById('copyNotes').addEventListener('click',copyNotes);
  document.getElementById('copyBottom').addEventListener('click',copyNotes);
  document.getElementById('printPage').addEventListener('click',()=>window.print());
  const previewButton = document.getElementById('previewMode');
  previewButton.addEventListener('click', () => {
    const showing = document.body.classList.toggle('brochure-mode');
    previewButton.setAttribute('aria-pressed', String(showing));
    previewButton.textContent = showing ? '전·후 비교 보기' : '브로셔 지면만 보기';
    document.getElementById('pages').scrollIntoView({block:'start'});
  });
  const dialog=document.createElement('dialog');dialog.className='image-dialog';dialog.innerHTML='<button type="button">닫기 ×</button><img alt=""><p></p>';document.body.appendChild(dialog);dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  function openPhoto(node){dialog.querySelector('img').src=`assets/${node.dataset.image}.jpg`;dialog.querySelector('img').alt=node.dataset.caption;dialog.querySelector('p').textContent=node.dataset.caption;dialog.showModal();}
  document.querySelectorAll('.photo-card').forEach(n=>{n.addEventListener('click',()=>openPhoto(n));n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPhoto(n);}});});
  const navs=[...document.querySelectorAll('.nav-item')];
  const cards=[...document.querySelectorAll('.page-card')];
  if('IntersectionObserver' in window){const ob=new IntersectionObserver(entries=>{entries.filter(e=>e.isIntersecting).forEach(e=>{navs.forEach(a=>a.setAttribute('aria-current',String(a.getAttribute('href')==='#'+e.target.id)));});},{rootMargin:'-13% 0px -64% 0px',threshold:0});cards.forEach(c=>ob.observe(c));}
})();

