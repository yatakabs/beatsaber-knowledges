// 全ページ共通の動作。そのコンポーネントがあるページでだけ動く
{
// 文は strings.yaml の js にある。build.py が、次の行に埋め込む
const X={"progress": "{all}項目のうち{fit}項目を表示中。", "dx_title": "質問ベースで原因を特定してみる", "dx_no": "質問{n}", "dx_done": "考えられる原因", "dx_reset": "最初からやり直す", "dx_a_q": "Beat Saber のフレームレートは HMD の設定どおりか", "dx_a_help": "NalulunaFPS や FPS Counter などの数字を HMD のリフレッシュレートの設定と比べる。同じ場面で HMD の映像がカクつくか、乱れるかも確認する。\n<b>数字が低い、または安定しない場合</b>：映像が滑らかに見えても「設定より低い、または不安定」を選ぶ。\n<b>数字を確認できない場合</b>：プレイ中の感覚を目安にする。セイバーが遅れる、引っかかると感じるときは「設定より低い、または不安定」を選ぶ。", "dx_a_1": "設定どおりで安定：数字は HMD の設定どおりで安定しているのに、映像がカクつく、または乱れる", "dx_a_2": "設定より低い、または不安定：数字が HMD の設定より低いか安定せず、映像もカクつく", "dx_b_q": "Link のビットレートやフレームレートは設定した値どおりか", "dx_b_help": "フレームレートの基準は HMD のリフレッシュレート（90 Hz なら 90 fps）。ビットレートの設定がデフォルト（0）のときは比べる値がないため、フレームレートだけで判断する。", "dx_b_t": "Performance HUD で Link の状態を確認", "dx_b_s1": "{win}＋{r} を押し、{path} と入力して「OK」を押す。フォルダが開く。", "dx_b_s2": "フォルダの中の「OculusDebugTool」を右クリックし、「管理者として実行」を選ぶ。確認の画面が表示されたら「はい」を押す。", "dx_b_s3": "「HUDs」の「Visible HUD」を「Performance」にし、「Performance HUD」の「Mode」を「Oculus Link」にする。", "dx_b_s4": "Beat Saber をプレイしながら、HMD に表示される Link のビットレートとフレームレートを確認する。", "dx_b_s5": "確認が終わったら、「Visible HUD」を「None」に戻す。", "dx_b_go": "スクリーンショット付きの手順", "dx_b_1": "設定した値より低い、または大きく変動する", "dx_b_2": "設定した値どおりで安定", "dx_c_q": "Beat Saber が重いのはどのようなときか", "dx_c_help": "アバターを非表示にするか別のアバターに変えて比べる。", "dx_c_1": "特定のアバターを使うときだけ", "dx_c_2": "アバターに関係なく常に", "dx_d_q": "Beat Saber のログに Exception や CRITICAL が大量に出ているか", "dx_d_help": "Beat Saber のフォルダの Logs を開いて確認する。", "dx_d_1": "大量に出ている", "dx_d_2": "出ていない", "dx_r1_q": "Oculus Link が原因", "dx_r1_help": "配信ソフトとの競合、Link の設定、ケーブルと USB ポートを順に確認する。", "dx_r1_go": "Oculus Link の確認", "dx_r2_q": "そのアバターが原因", "dx_r2_help": "同じアバター（VRM）を別のアプリで表示しても重いなら、アバター自体の負荷が高い。メッシュのベイクやテクスチャサイズの縮小が有効。", "dx_r2_go": "アバターの軽量化", "dx_r3_q": "エラーを出している Mod か関連する Mod が原因", "dx_r3_help": "その Mod を外し、Beat Saber の重さが変わるかを確認する。", "dx_r3_go": "原因の Mod の特定", "dx_r4_q": "原因を特定できない", "dx_r4_help": "エラーを出さずに重くなる Mod もある。", "dx_r4_go": "負荷の原因になりやすい Mod", "dx_r5_q": "原因を特定できない", "dx_r5_help": "Beat Saber のフレームレートと Link に異常は見られない。", "dx_r5_go": "残りの確認事項", "back": "1つ戻る", "copied": "コピーしました", "copy_select": "選択しました。Ctrl+C でコピー", "uj_number": "数字だけを入力する。", "uj_empty": "赤い範囲：USB 2.0 で認識されている場合の速度", "uj_big": "値が大きすぎる。単位を確認する。", "uj_small": "値が小さすぎる。単位を確認する。", "uj_usb2": "USB 2.0 で認識されている可能性が高い。USB 3.0 に対応したケーブルとポートを使っているかを確認する。", "uj_slow": "USB 3.0 としては遅い。ケーブルかポートを1つずつ替えて測り直す。", "uj_ok": "USB 3.0 として正常な範囲。Link の帯域は足りている。不調の原因はほかにある可能性が高い。", "sim_all": "この高さでは部屋のほぼ全体で推定位置のばらつきが小さい。", "search_none": "該当なし。短い語句か別の表現で検索。", "search_near": "一致する項目なし。近い項目 {n}件", "link_shown": "アドレスバーに表示しました", "ang_front": "真正面", "ang_slant": "斜め", "ang_side": "真横", "ang_back": "裏側寄り", "at_foot": "（足元）", "at_waist": "（腰）", "at_head": "（頭）", "copy": "コピー", "link_copy": "リンクをコピー", "link_copy_to": "「{title}」へのリンクをコピー", "ang_out": "{deg}度（{side}）", "ang_sensors": "光を受けるセンサー：約{n}個（最も少ない方向で{min}個）", "ang_none": "位置を計算できない", "ang_error": "奥行きの推定値のばらつき（標準偏差の目安）：{mm} mm", "ang_some": "一部の方向では位置を計算できない", "ang_part": "約{n}割の方向では位置を計算できない", "tracker_vive": "VIVE Tracker (3.0)", "tracker_tundra": "Tundra Tracker", "sim_share": "推定位置のばらつきごとの面積の割合：{list}。", "sim_0": "小", "sim_1": "中", "sim_2": "大", "sim_3": "見えない", "sim_part": "{name} {n}%", "sim_less": "1未満", "comma": "、", "sim_station": "Base Station {n}。矢印キーで動かす", "close": "閉じる", "hits": "{n}件", "search_rel": "関連語「{w}」で一致", "hits_more": "{n}件以上", "search_example": "例：カクつく、USB、Tundra", "search_label": "検索キーワード"},T=(k,v={})=>X[k].replace(/\{(\w+)\}/g,(_,n)=>v[n]);
const BASE=new URL('..',document.currentScript.src).href;  // 公開するフォルダの一番上
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const K='bs-guide-v1';let S={c:'all',r:'all',u:{nvidia:1,avatar:1,voice:1}};
try{const o=JSON.parse(localStorage.getItem(K));if(o&&o.u)S={c:o.c,r:o.r,u:o.u}}catch(e){}
if(!['all','link','air','etc'].includes(S.c))S.c='all';if(!['all','svr','ovr','both'].includes(S.r))S.r='all';
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};

// 環境での絞り込み
const items=$$('.fx ol.steps>li'),env=$('#env');
const fits=t=>!t||t.split(' ').some(x=>/^(link|air)$/.test(x)?S.c==='all'||S.c===x:/^(svr|ovr|both)$/.test(x)?S.r==='all'||S.r===x:S.u[x]);
const paint=()=>{
  if(!env)return;
  items.forEach(li=>li.hidden=!fits(li.dataset.t));
  $$('[name=con]',env).forEach(i=>i.checked=i.value===S.c);$$('[name=run]',env).forEach(i=>i.checked=i.value===S.r);$$('[type=checkbox]',env).forEach(i=>i.checked=!!S.u[i.value]);
  $$('.fx').forEach(g=>{const none=$$('ol.steps>li',g).every(l=>l.hidden);$$('h2,p',g).forEach(e=>{if(!e.closest('li'))e.hidden=none})});
  $('#cnt').textContent=T('progress',{all:items.length,fit:items.filter(l=>!l.hidden).length});
  $('[type=reset]',env).setAttribute('aria-disabled',S.c==='all'&&S.r==='all'&&Object.values(S.u).every(Boolean))};
const showAll=()=>{S.c=S.r='all';for(const k in S.u)S.u[k]=1;save();paint()};
if(env){
  env.addEventListener('submit',e=>e.preventDefault());
  env.addEventListener('reset',e=>{e.preventDefault();showAll()});
  env.addEventListener('change',e=>{const i=e.target;if(i.name==='con')S.c=i.value;else if(i.name==='run')S.r=i.value;else S.u[i.value]=i.checked?1:0;save();paint()});
}
paint();

// 絞り込みで隠れた項目へのリンクは、絞り込みを外して表示する。閉じた項目や追加情報へのリンクは、開いて表示する（他のページから来たときも同じ）
const target=()=>location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));
const reveal=()=>{const t=target();const o=t&&(t.matches('.fold')?t:t.matches('ol.steps>li')&&$('details',t));if(o)o.open=true;let u=t&&t.parentElement,z=o;while(u){if(u.matches('details:not(.menu)')&&!u.open)u.open=z=true;u=u.parentElement}if(z)t.scrollIntoView();if(!t||!t.hidden)return;showAll();t.scrollIntoView()};
addEventListener('hashchange',reveal);reveal();

// 手順の切り替え（Windows のバージョン、使うアプリ）。選んだものを、ほかの項目、ページ、クイックガイドにも使う
const OS=$$('.os'),gk=g=>'bs-tab-'+g;
if(OS.length){const at=g=>{try{return localStorage.getItem(gk(g))||'0'}catch(e){return pick[g]||'0'}},pick={};
 const set=()=>{$$('[data-gp]').forEach(p=>p.hidden=p.dataset.v!==at(p.dataset.gp));$$('.os [data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===at(b.dataset.g)))};
 OS.forEach(o=>{o.hidden=false;o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const y=b.getBoundingClientRect().top;pick[b.dataset.g]=b.dataset.v;try{localStorage.setItem(gk(b.dataset.g),b.dataset.v)}catch(e){}set();scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'})})});
 $$('[data-gp]>p:first-child').forEach(p=>p.hidden=true);set()}

// 原因の診断
const box=$('#dx');
if(box){const L=box.dataset,N={
 a:{q:T('dx_a_q'),h:T('dx_a_help'),o:[[T('dx_a_1'),'b'],[T('dx_a_2'),'c']]},
 b:{pre:`<p class="q">${T('dx_b_t')}</p><ol class="how"><li>${T('dx_b_s1',{win:'<kbd>Windows</kbd>',r:'<kbd>R</kbd>',path:'<code>C:\\Program Files\\Meta Horizon\\Support\\oculus-diagnostics</code>'})}</li>${[T('dx_b_s2'),T('dx_b_s3'),T('dx_b_s4'),T('dx_b_s5')].map(t=>`<li>${t}</li>`).join('')}</ol><p class="h"><a href="${L.link}#hud">${T('dx_b_go')}</a></p>`,q:T('dx_b_q'),h:T('dx_b_help'),o:[[T('dx_b_1'),'r1'],[T('dx_b_2'),'r5']]},
 c:{q:T('dx_c_q'),h:T('dx_c_help'),o:[[T('dx_c_1'),'r2'],[T('dx_c_2'),'d']]},
 d:{q:T('dx_d_q'),h:T('dx_d_help'),o:[[T('dx_d_1'),'r3'],[T('dx_d_2'),'r4']]},
 r1:{q:T('dx_r1_q'),h:T('dx_r1_help'),g:[T('dx_r1_go'),L.link]},
 r2:{q:T('dx_r2_q'),h:T('dx_r2_help'),g:[T('dx_r2_go'),L.avatar]},
 r3:{q:T('dx_r3_q'),h:T('dx_r3_help'),g:[T('dx_r3_go'),L.mod]},
 r4:{q:T('dx_r4_q'),h:T('dx_r4_help'),g:[T('dx_r4_go'),L.heavy]},
 r5:{q:T('dx_r5_q'),h:T('dx_r5_help'),g:[T('dx_r5_go'),L.more]}};
let path=['a'];
const dx=f=>{const k=path.at(-1),n=N[k],past=path.slice(0,-1).map((p,i)=>`<li>${N[p].q}：<b>${N[p].o.find(o=>o[1]===path[i+1])[0]}</b></li>`).join('');
 box.innerHTML=`<p class="t">${T('dx_title')}</p>${past?`<ol class="past">${past}</ol>`:''}<div class="st"><p class="no">${n.o?T('dx_no',{n:path.length}):T('dx_done')}</p>${n.pre||''}<p class="q" tabindex="-1">${n.q}</p>${n.h.split('\n').map((t,i,a)=>i?`${i===1?'<ul class="h">':''}<li>${t}</li>${i===a.length-1?'</ul>':''}`:`<p class="h">${t}</p>`).join('')}${n.o?`<div class="row opt">${n.o.map(([t,k])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`:`<div class="row"><a class="go" href="${n.g[1]}">${n.g[0]}</a></div>`}${past?`<div class="row"><button type="button" class="b" data-k="<">${T('back')}</button><button type="button" class="b" data-k="0">${T('dx_reset')}</button></div>`:''}</div>`;if(f)$('.q[tabindex]',box).focus({preventScroll:true})};
box.addEventListener('click',e=>{const k=e.target.dataset.k;if(!k)return;if(k==='<')path.pop();else if(k==='0')path=['a'];else path.push(k);dx(1)});dx();}

// 目次の節の一覧を開閉する
$$('.tg').forEach(b=>b.addEventListener('click',()=>{const o=b.parentNode.nextElementSibling;o.hidden=!o.hidden;b.setAttribute('aria-expanded',!o.hidden)}));

// コピー
$$('.cp button').forEach(b=>b.addEventListener('click',async()=>{const c=$('code',b.parentNode);try{await navigator.clipboard.writeText(c.textContent.trim());b.textContent=T('copied')}catch(e){getSelection().selectAllChildren(c);b.textContent=T('copy_select')}setTimeout(()=>b.textContent=T('copy'),2200)}));

// トラッカーの向きの比較。値は sources/lighthouse-geometry.py の結果（光を受けるセンサー、最少、奥行きの推定値の標準偏差 mm、計算できない方向の割合）
if($('#ang')){
const TR=[[T('tracker_vive'),20,[[5,5,31,0],[7,6,25,0],[7,7,25,0],[8,7,23,0],[8,6,26,0],[7,6,29,0],[6,6,31,0],[6,5,32,0],[5,4,33,0],[4,3,32,.47],[2,1,0,1]]],[T('tracker_tundra'),18,[[8,8,26,0],[7,7,32,0],[8,6,34,0],[7,6,40,0],[7,5,43,0],[7,5,45,0],[6,4,46,0],[5,3,49,.03],[3,2,54,.56],[3,2,47,.78],[2,0,0,1]]]];
const r=$('#ang-r'),go=()=>{const d=+r.value,i=d/15;$('#ang-t').setAttribute('transform',`rotate(${d} 520 105)`);
 $('#ang-o').textContent=T('ang_out',{deg:d,side:d===0?T('ang_front'):d<90?T('ang_slant'):d===90?T('ang_side'):T('ang_back')});
 $('#ang-c').innerHTML=TR.map(([n,k,v])=>{const[s,m,e,x]=v[i];return`<div><b>${n}</b><span class="dots" aria-hidden="true">${[...Array(k)].map((_,j)=>`<i${j<s?' class="on"':''}></i>`).join('')}</span><span>${T('ang_sensors',{n:s,min:m})}</span><span class="er">${x===1?T('ang_none'):`${T('ang_error',{mm:e})}<i style="width:${e/60*100}%"></i>`}</span>${x&&x<1?`<span class="w">${x<.1?T('ang_some'):T('ang_part',{n:Math.round(x*10)})}</span>`:''}</div>`}).join('')};
r.addEventListener('input',go);go();}

// Base Station の配置。1台ごとの測定誤差の標準偏差を、横方向は距離に、奥行きは距離の2乗に比例すると仮定し、全台の測定を合わせた推定位置の標準偏差（3方向の合計、mm）を求める。色の境目は 2 mm と 6 mm
if($('#sim')){
const NS='http://www.w3.org/2000/svg',svg=$('#sim-s'),G=25,Q=5/G,P=[[-2.4,-2.4],[2.4,2.4],[2.4,-2.4],[-2.4,2.4]];let B=[],hide=false;
const el=(n,a,p=svg)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
const cells=[];for(let y=0;y<G;y++)for(let x=0;x<G;x++)cells.push([-2.5+(x+.5)*Q,-2.5+(y+.5)*Q,el('rect',{x:-2.5+x*Q,y:-2.5+y*Q,width:Q+.004,height:Q+.004})]);
el('rect',{x:-2.5,y:-2.5,width:5,height:5,class:'wall'});const top=el('g',{});
const err=A=>{if(!A.length)return 1/0;let a=0,b=0,c=0,d=0,e=0,f=0;for(const[u,l,z]of A){const i=1/(l*l),j=1/(z*z)-i;a+=i+j*u[0]*u[0];b+=j*u[0]*u[1];c+=j*u[0]*u[2];d+=i+j*u[1]*u[1];e+=j*u[1]*u[2];f+=i+j*u[2]*u[2]}
 const D=a*(d*f-e*e)-b*(b*f-c*e)+c*(b*e-c*d);return Math.sqrt(((d*f-e*e)+(a*f-c*c)+(a*d-b*b))/D)};
const see=(s,h,p)=>{const v=[p[0]-s[0],p[1]-s[1],p[2]-h],r=Math.hypot(...v),m=[-s[0],-s[1],1-h],k=Math.hypot(...m)||1,F=m.map(x=>x/k),n=Math.hypot(F[0],F[1])||1,R=[F[1]/n,-F[0]/n,0],U=[R[1]*F[2],-R[0]*F[2],R[0]*F[1]-R[1]*F[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],z=dt(v,F);
 if(r<.3||r>7||z<=0||Math.abs(Math.atan2(dt(v,R),z))>1.309||Math.abs(Math.atan2(dt(v,U),z))>.96)return 0;return[v.map(x=>x/r),.1*r,3.4*r*r]};
const draw=()=>{const h=+$('#sim-h').value,z=+$('#sim-z').value,c=[0,0,0,0];$('#sim-ho').textContent=h.toFixed(1)+' m';$('#sim-zo').textContent=z.toFixed(1)+' m'+(z<.4?T('at_foot'):z>.8&&z<1.2?T('at_waist'):z>1.5&&z<1.9?T('at_head'):'');
 for(const[x,y,e]of cells){const A=B.map(s=>see(s,h,[x,y,z])).filter(Boolean);let E=err(A);if(hide&&A.length)E=Math.max(...A.map((_,i)=>err(A.filter((_,j)=>j!==i))));const g=E<2?0:E<6?1:E<1/0?2:3;c[g]++;e.setAttribute('class','g'+g)}
 const p=c.map(v=>Math.round(v/cells.length*100));$('#sim-o').textContent=p[0]>99?T('sim_all'):T('sim_share',{list:['sim_0','sim_1','sim_2','sim_3'].map((t,i)=>c[i]?T('sim_part',{name:T(t),n:p[i]||T('sim_less')}):'').filter(Boolean).join(T('comma'))})};
const lim=v=>Math.max(-2.8,Math.min(2.8,v)),put=(g,i)=>g.setAttribute('transform',`translate(${B[i]})`);
const set=n=>{B=P.slice(0,n).map(a=>[...a]);top.replaceChildren();$$('#sim [data-n]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));
 B.forEach((_,i)=>{const g=el('g',{tabindex:0,role:'button',class:'bs','aria-label':T('sim_station',{n:i+1})},top);el('circle',{r:.24},g);el('text',{y:.09,'text-anchor':'middle'},g).textContent=i+1;put(g,i);
  g.addEventListener('pointerdown',e=>{g.setPointerCapture(e.pointerId);e.preventDefault();g.focus({preventScroll:true})});
  g.addEventListener('pointermove',e=>{if(!g.hasPointerCapture(e.pointerId))return;const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());B[i]=[lim(q.x),lim(q.y)];put(g,i);draw()});
  g.addEventListener('keydown',e=>{const d={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];if(!d)return;e.preventDefault();B[i]=[lim(B[i][0]+d[0]),lim(B[i][1]+d[1])];put(g,i);draw()})});draw()};
$('#sim').addEventListener('click',e=>{const n=e.target.dataset.n;if(n)set(+n)});['#sim-h','#sim-z'].forEach(q=>$(q).addEventListener('input',draw));$('#sim-b').addEventListener('change',e=>{hide=e.target.checked;draw()});set(2);}

// USBテストの判定
if($('#uj')){const go=()=>{const s=$('#uj-v').value.normalize('NFKC').trim(),v=s&&/^\d+(\.\d+)?$/.test(s)?+s*($('#uj-u').value==='Gbps'?1000:1):0,p=$('#uj-p'),o=$('#uj-o');p.hidden=!v;
 if(!v){o.textContent=s?T('uj_number'):T('uj_empty');return}
 p.style.left=Math.max(0,Math.min(99,(Math.log10(v)-2)/1.699*100))+'%';
 o.textContent=v>20000?T('uj_big'):v<20?T('uj_small'):v<480?T('uj_usb2'):v<1700?T('uj_slow'):T('uj_ok')};
$('#uj').addEventListener('input',go);}

// 画像を、ページの中で大きく表示する
const dlg=(c,h)=>{const d=document.createElement('dialog');d.className=c;d.innerHTML=h;document.body.append(d);d.addEventListener('click',e=>{if(e.target===d)d.close()});return d};
let zm;$$('.shot a').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();zm=zm||dlg('zoom','<button type="button" class="x">'+T('close')+'</button><div><img alt=""></div>');$('.x',zm).onclick=()=>zm.close();const i=$('img',zm);i.src=a.href;i.alt=$('img',a).alt;zm.showModal()}));

// 検索。索引（search.js）は、最初に開いたときに読み込む
let sd,IX,SY;const nz=s=>s.normalize('NFKC').toLowerCase(),hx=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// 同じ文字として扱う違い（大文字、全角、ひらがな、長音、空白など）を消す。m は、消した後の位置から元の位置への対応
const fold=s=>{let t='';const m=[];[...s].forEach((c,i)=>{for(const x of nz(c)){if(/[\sー・\-_]/.test(x))continue;t+=x>='ぁ'&&x<='ゖ'?String.fromCharCode(x.charCodeAt(0)+96):x;m.push(i)}});return{t,m,n:s}};
const key=s=>fold(s.normalize('NFKC')).t;
// 語 w が文字列 f に出てくる範囲。短い英数字の関連語は、単語として一致するときだけ数える
const spans=(f,{w,s})=>{const r=[];for(let i=f.t.indexOf(w);i>=0;i=f.t.indexOf(w,i+w.length)){const a=f.m[i],b=f.m[i+w.length-1]+1;if(!s||!/^[a-z0-9]{1,4}$/.test(w)||!/[a-z0-9]/i.test((f.n[a-1]||'')+(f.n[b]||'')))r.push([a,b])}return r};
// 文字の違い（足りない、余る、別の文字）の数。sub なら、b の一部との違いの最小
const diff=(a,b,sub)=>{let p=[...Array(b.length+1)].map((_,j)=>sub?0:j);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return sub?Math.min(...p):p[b.length]};
// 検索語を、その語と関連語の一覧にする。near なら、書き間違いも関連語とみなす
const alts=(q,near)=>{const o=[{w:q}],ex=SY.some(g=>g.some(([x])=>x===q));SY.forEach(g=>{if(g.some(([x])=>x===q||!ex&&q.length>2&&x.startsWith(q)||near&&q.length>2&&x.length>2&&diff(q,x)<2))g.forEach(([x,t])=>{if(x!==q)o.push({w:x,s:1,t})})});return o};
const load=()=>{IX=(window.BSX||[]).map(x=>[fold(x[1]),fold(x[0]),fold(x[3])]);SY=(window.BSY||[]).map(g=>g.map(t=>[key(t),t]))};
const rate=(e,A)=>{let n=0;A.forEach(a=>{const k=a.s?.6:1;n=Math.max(n,(spans(e[0],a).length?9*k:0)+(spans(e[1],a).length?3*k:0)+(spans(e[2],a).length?k:0))});return n};
// 空白で区切られていても、つなげた形が関連語の一覧にあれば、1つの語として扱う（Meta Quest など）
const join=a=>{const o=[];for(let i=0;i<a.length;){let n=Math.min(4,a.length-i);while(n>1&&!SY.some(g=>g.some(([x])=>x===a.slice(i,i+n).join(''))))n--;o.push(a.slice(i,i+n).join(''));i+=n}return o};
// 検索した語そのものではなく、関連語で見つかった項目に示す語
const via=(e,A)=>[...new Set(A.flatMap(a=>{const hit=x=>e.some(f=>spans(f,x).length);return hit(a[0])?[]:a.filter(x=>x.s&&hit(x)).slice(0,2).map(x=>x.t)}))];
const find=q=>{const o=$('.res',sd),B=window.BSX||[];if(!B.length)return;if(!IX)load();let w=join(nz(q).split(/\s+/).map(key).filter(Boolean));if(!w.length){o.innerHTML='';$('.hit',sd).textContent='';return}
 const sort=R=>R.sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,20);
 const all=()=>sort(IX.map((e,i)=>{const n=A.map(a=>rate(e,a));return n.every(Boolean)&&[n.reduce((x,y)=>x+y),i]}).filter(Boolean));
 let A=w.map(x=>alts(x)),near=0,R=all();
 // 文の形で入力されたときは、助詞で分ける（コントローラーが飛ぶ → コントローラー、飛ぶ）
 if(!R.length){const c=join(nz(q).replace(/([ァ-ヶー一-龠a-z0-9])(?:[がをはも]|[のにで](?=[ァ-ヶ一-龠a-z0-9]))/g,'$1 ').split(/\s+/).map(key).filter(Boolean));if(c.length>w.length){w=c;A=w.map(x=>alts(x));R=all()}}
 // すべての語を含む項目がないときは、語を細かく分け、書き間違いも許して、当てはまる語の多い項目を出す
 if(!R.length){near=1;const c=[...new Set(nz(q).match(/[ァ-ヶー]{2,}|[一-龠々]{2,}|[一-龠々][ぁ-ん]|[ぁ-ん]{4,}|[a-z0-9]{2,}/g)||w)].map(key);
  A=c.map(x=>alts(x,1));const S=IX.map((e,i)=>{let h=0,n=0;A.forEach((a,k)=>{let r=rate(e,a);const x=c[k];if(!r&&x.length>3){const d=x.length>7?2:1;r=diff(x,e[0].t,1)<=d?4:diff(x,e[2].t,1)<=d?.5:0}if(r){h++;n+=r}});return[h*100+n,i,h]}),top=Math.max(...S.map(x=>x[2]));R=sort(S.filter(x=>x[2]&&x[2]>=top-1)).slice(0,10)}
 const L=A.flat(),mk=(s,f=fold(s))=>{const m=L.flatMap(a=>spans(f,a)).sort((a,b)=>a[0]-b[0]||b[1]-a[1]),c=[...s];let r='',p=0;m.forEach(([a,b])=>{if(a<p)return;r+=hx(c.slice(p,a).join(''))+'<mark>'+hx(c.slice(a,b).join(''))+'</mark>';p=b});return r+hx(c.slice(p).join(''))};
 $('.hit',sd).textContent=!R.length?T('search_none'):near?T('search_near',{n:R.length}):T(R.length===20?'hits_more':'hits',{n:R.length});
 o.innerHTML=R.map(([,i])=>{const[p,t,u,b]=B[i],k=L.flatMap(a=>spans(IX[i][2],a)).map(x=>x[0]),a=Math.max(0,(k.length?Math.min(...k):0)-24);return`<li><a href="${BASE+u}"><b>${mk(t)}</b>${p===t?'':`<small>${hx(p)}</small>`}${via(IX[i],A).map(t=>`<i class="rel">${T('search_rel',{w:hx(t)})}</i>`).join('')}<span>${a?'…':''}${mk(b.slice(a,a+92))}${b.length>a+92?'…':''}</span></a></li>`}).join('')};
const search=()=>{if(!sd){sd=dlg('search','<form method="dialog"><input type="search" placeholder="'+T('search_example')+'" aria-label="'+T('search_label')+'" autocomplete="off"><button>'+T('close')+'</button></form><p class="hit" aria-live="polite"></p><ul class="res"></ul>');
  $('input',sd).addEventListener('input',e=>find(e.target.value));$('input',sd).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const a=$('.res a',sd);if(a)a.click()}});
  sd.addEventListener('click',e=>{if(e.target.closest('.res a'))sd.close()});
  sd.addEventListener('keydown',e=>{if(!/^Arrow(Up|Down)$/.test(e.key))return;const L=$$('.res a',sd),i=L.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);e.preventDefault();(L[i]||$('input',sd)).focus()});
  const s=document.createElement('script');s.src=BASE+'assets/search.js';s.onload=()=>find($('input',sd).value);document.head.append(s)}
 sd.showModal();$('input',sd).select()};
$$('[data-search]').forEach(b=>b.addEventListener('click',search));
$$('[data-toc]').forEach(b=>b.addEventListener('click',()=>{const m=$('.menu');m.open=true;m.scrollIntoView();$('summary',m).focus({preventScroll:true})}));
addEventListener('keydown',e=>{if(!(e.key==='/'&&!e.ctrlKey&&!e.altKey||e.key==='k'&&(e.ctrlKey||e.metaKey))||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||$('dialog[open]'))return;e.preventDefault();search()});

// 見出しと、開いた項目へのリンクをコピーする。項目へのリンクを開くと、その項目が開いた状態で表示される（reveal）
const copier=(id,title,icon)=>{const b=document.createElement('button'),idle=icon?'':T('link_copy');b.type='button';b.className='ln-c';b.textContent=idle;if(icon)b.title=T('link_copy');b.setAttribute('aria-label',T('link_copy_to',{title}));
 b.addEventListener('click',async()=>{const u=location.href.split('#')[0]+'#'+id;try{await navigator.clipboard.writeText(u);b.textContent=T('copied')}catch(e){location.hash=id;b.textContent=T('link_shown')}setTimeout(()=>b.textContent=idle,2200)});return b};
$$('main:not(.top) :is(h2,h3)[id]').forEach(h=>h.append(copier(h.id,h.textContent)));
$$('ol.steps>li[id]>details,details.fold[id]').forEach(d=>{const s=$('summary',d),p=document.createElement('p');p.className='ln-r';p.append(copier(d.id||d.parentNode.id,($('b',s)?.firstChild||s).textContent.trim(),1));s.after(p)});

// 索引：対象のラベルで絞り込む。複数選ぶと #tag-link,mod の形になり、どれかに当てはまる項目を表示する。各ラベルのリンク先は、そのラベルを足すか外した後の状態
const tf=$('.tf');
if(tf){const list=$$('.idx li'),pick=()=>{const q=((decodeURIComponent(location.hash).match(/^#tag-([\w,-]+)$/)||[])[1]||'').split(','),tags=$$('a:not(.all)',tf).map(a=>a.id.slice(4)),sel=tags.filter(x=>q.includes(x)),on=sel.length>0,hit=l=>(l.dataset.t||'').split(' ').some(x=>sel.includes(x));
  list.forEach(l=>{l.hidden=on&&!hit(l)&&!$$('li',l).some(hit);l.classList.toggle('hit',on&&hit(l))});
  $$('.idx section').forEach(s=>s.hidden=on&&!$$('li',s).some(hit));$('.idx').classList.toggle('on',on);
  $$('a:not(.all)',tf).forEach(a=>{const k=a.id.slice(4),has=sel.includes(k),to=tags.filter(x=>x===k?!has:sel.includes(x));a.setAttribute('href',to.length?'#tag-'+to.join(','):'#tags');has?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});$('.all',tf).hidden=!on;
  $('#tn').textContent=on?T('hits',{n:list.filter(hit).length}):'';if(on)scrollTo(0,0)};
 addEventListener('hashchange',pick);pick()}

// 目次：いま読んでいる節に印を付ける
const R=$$('.rail .now ol a'),cur=$('.rail a[aria-current]');
if(cur){const rl=$('.rail');rl.scrollTop=Math.max(0,cur.getBoundingClientRect().top-rl.getBoundingClientRect().top-rl.clientHeight/3);
const H=R.map(a=>document.getElementById(a.hash.slice(1)));
const spy=()=>{let n=-1;H.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<140)n=i});if(scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)n=H.length-1;cur.classList.toggle('on',n<0);R.forEach((a,i)=>a.classList.toggle('on',i===n))};
let tk=0;addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(()=>{tk=0;spy()})},{passive:true});spy();}
}
