import { useEffect, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, CircleHelp, Newspaper, Compass } from 'lucide-react';
import { Button, Input } from './ui';
import { href, getLanguage, primaryViews, topicGroups } from './hub/navigation';
import { checkDate, baselineDate, resources, searchResources, normalize, label, langs, locales, resourceLanguages, local, topics, matchesRegion, resourceTitle, type Locale, type Resource, type ResourceLanguage, type L } from './hub/resources';
import { ui, brief, briefDate, paths, plan, languageRows, practicePrompt, financeDiscovery, dashboard } from './hub/editorial';
import { discoveryCards, discoverySteps, discoveryExamples } from './hub/discovery-cards';
import { specialisation, earning, specialityBenefits, specialisationOverview, benefitsURL, requirementsURLs } from './hub/specialisation';
import { nifty, functions, scenarios, partnerNiftyDeck, galleryURL } from './hub/nifty';
import { marketKeys, marketAliases, chinaMarkets } from './hub/market-data';
import { marketCopy } from './hub/market-copy';
import { flow, planActions, planGrid, sourceUpdates, changelog, why, needs, reviewWindow } from './hub/workflow';
import { learnCopy, learnStages, learnRoles, type LearnItem, type LearnRole } from './hub/learning';
import './refresh.css';
const F=(k:string,l:Locale)=>local(flow[k],l);

const resourceMap=new Map(resources.map(r=>[r.id,r]));
const displayDate=(v:string,l:Locale) => v ? new Intl.DateTimeFormat(l==='en'?'en-AU':l,{year:'numeric',month:'short',day:v.length>7?'numeric':undefined,timeZone:'UTC'}).format(new Date(v.length===7?v+'-01':v)) : local(ui.notStated,l);
const W=(k:string,l:Locale)=>ui[k]?local(ui[k],l):k==='learn'?local(learnCopy.nav,l):label(k,l);
const M=(k:string,l:Locale)=>local(marketCopy[k],l);
const tone:Record<string,string>={public:'ok',partner:'info',nda:'warn',current:'ok',fy27:'info',historical:'quiet',new:'ok',updated:'info',important:'warn',action:'danger',superseded:'quiet',retired:'danger'};
function Badge({k,l}:{k:string;l:Locale}) {return <span className={`state ${tone[k]??'quiet'}`}>{label(k,l)}</span>;}
function SourceLinks({ids,l}:{ids:string[];l:Locale}) {return <ul className="source-links">{ids.map(id=>{const r=resourceMap.get(id); return r&&<li key={id}><Link to={href(l,'catalog',{asset:id})}>{r.title}</Link></li>;})}</ul>;}
const isCommercial=(r:Resource)=>r.sections.some(k=>k==='fund'||k==='fin');
const showSummary=(r:Resource,l:Locale)=>r.original===l||!isCommercial(r);
function EventDate({event,l}:{event:NonNullable<Resource['events']>[number];l:Locale}) {
 return <span className="market-event-date"><bdi>{local(event.place,l)}</bdi> <span aria-hidden="true">·</span> <time dateTime={event.start}>{displayDate(event.start.slice(0,10),l)}, {event.start.slice(11,16)}–{event.end.slice(11,16)} {event.zone}</time> <span aria-hidden="true">·</span> {M(event.format,l)}</span>;
}
function Row({r,l,rank=false,calendar=false}:{r:Resource;l:Locale;rank?:boolean;calendar?:boolean}){
 const {search}=useLocation();
 const returnSearch=search||(rank?'?view=home':'');
 return <li className={`resource-row${rank?' ranked-row':''}`}><Link to={href(l,'catalog',{asset:r.id})} state={{returnSearch}}>
  <span className="row-icon" aria-hidden="true">{rank?String(r.rank).padStart(2,'0'):<BookMark k={r.type}/>}</span>
  <div className="resource-entry"><strong>{resourceTitle(r,l)}</strong>{showSummary(r,l)&&<p>{local(r.description,l)}</p>}
   <div className="row-meta"><span>{label(r.product,l)}</span><span>{r.source}</span>{!rank&&<Badge k={r.status} l={l}/>}</div>
   {calendar&&r.events?.map(e=><EventDate key={e.start} event={e} l={l}/>)}
  </div><ArrowRight className="out" size={16} aria-hidden="true"/>
 </Link></li>;
}
function BookMark({k}:{k:string}) {return k==='news'?<Newspaper size={16}/>:k==='lab'?<Compass size={16}/>:<LayersMini/>;}
function LayersMini(){return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><path d="M4 9l8-5 8 5-8 5zM4 13l8 5 8-5M4 17l8 5 8-5"/></svg>;}
const homeNext=['Continue exploring','次に見るリソース','더 둘러보기','继续探索','繼續探索'] as const;
const hero={
 eyebrow:['For Microsoft partners across Australia, New Zealand and Asia','オーストラリア、ニュージーランド、アジアの Microsoft パートナー向け','호주, 뉴질랜드, 아시아의 Microsoft 파트너를 위한 허브','面向澳大利亚、新西兰及亚洲的 Microsoft 合作伙伴','專為澳洲、紐西蘭及亞洲的 Microsoft 合作夥伴打造'],
 a:['Everything you need to build a','Copilot の実践に必要なものを、','Copilot 비즈니스를 만드는 데 필요한 모든 것을','打造 Copilot 业务所需的一切，','打造 Copilot 業務所需的一切，'],
 b:['Copilot practice.','ひとつの場所に。','한곳에서.','尽在一处。','盡在一處。'],
 lead:['The right Microsoft resource for every stage of the customer journey, with guidance on when to use it, who it is for and what has changed this week.','顧客の各段階に合った Microsoft の資料を、使う場面、対象者、今週の変更点とともにまとめました。','고객 여정의 단계마다 맞는 Microsoft 자료를 언제, 누구에게 쓰는지와 이번 주 변경 사항과 함께 안내합니다.','为客户旅程的每个阶段提供合适的 Microsoft 资源，并说明使用时机、适用对象和本周更新。','為客戶旅程的每個階段提供合適的 Microsoft 資源，並說明使用時機、適用對象和本週更新。'],
 resources:['Verified resources','確認済みの資料','검증된 자료','已核实资源','已核實資源'],
 languages:['Hub languages','ハブの言語','허브 언어','平台语言','平台語言'],
 markets:['Regional views','地域別ビュー','지역별 보기','区域视图','區域檢視'],
 topSub:['Twenty starting points, chosen for partner sellers, architects and practice leads.','パートナーの営業、アーキテクト、事業責任者のための 20 の出発点。','파트너 영업, 아키텍트, 사업 책임자를 위한 20가지 출발점입니다.','为合作伙伴销售、架构师和业务负责人精选的 20 个起点。','為合作夥伴銷售、架構師和業務負責人精選的 20 個起點。'],
 topics:['Browse by topic','トピックから探す','주제별 찾아보기','按主题浏览','依主題瀏覽'],
 marketsTitle:['Explore by market','地域から探す','시장별로 살펴보기','按市场探索','依市場探索'],
 briefKicker:['This week','今週','이번 주','本周','本週'],
} as const satisfies Record<string,L>;
function Home({l}:{l:Locale}) {
 const h=(k:keyof typeof hero)=>local(hero[k],l);
 const fmt=new Intl.NumberFormat(l);
 return <div className="home-layout">
  <section className="hero" aria-labelledby="hero-h">
   <div className="hero-aurora" aria-hidden="true"><span/><span/><span/><span/></div>
   <p className="eyebrow"><span className="spark" aria-hidden="true"/>{h('eyebrow')}</p>
   <h1 id="hero-h">{h('a')} <em>{h('b')}</em></h1>
   <p className="hero-lead">{h('lead')}</p>
   <nav className="home-actions" aria-label={local(homeNext,l)}>
    <Link className="pill primary" to={href(l,'catalog')}><span>{F('browse',l)}</span><ArrowRight size={17} aria-hidden="true"/></Link>
    <Link className="pill" to={href(l,'whatsNew')}><span>{F('seeNew',l)}</span></Link>
    <Link className="pill" to={href(l,'plan')}><span>{F('startPlan',l)}</span></Link>
   </nav>
   <dl className="hero-stats">
    <div><dt>{h('resources')}</dt><dd>{fmt.format(resources.length)}</dd></div>
    <div><dt>{h('languages')}</dt><dd>{fmt.format(locales.length)}</dd></div>
    <div><dt>{h('markets')}</dt><dd>{fmt.format(marketKeys.length)}</dd></div>
   </dl>
  </section>
  <section className="toplist reveal" aria-labelledby="top-resources-h">
   <div className="section-intro">
    <div><h2 id="top-resources-h">{W('top',l)}</h2><p>{h('topSub')}</p></div>
    <Link className="catalog-entry" to={href(l,'catalog')}>{W('whole',l)} <ArrowRight size={16} aria-hidden="true"/></Link>
   </div>
   <ol className="ranked-list" role="list">{resources.slice(0,20).map(r=><Row key={r.id} r={r} l={l} rank/>)}</ol>
  </section>
  <section className="learn-teaser reveal" aria-labelledby="learn-teaser-h">
   <div className="section-intro">
    <div><h2 id="learn-teaser-h">{local(learnCopy.homeTitle,l)}</h2><p>{local(learnCopy.homeSub,l)}</p></div>
    <Link className="catalog-entry" to={href(l,'learn')}>{local(learnCopy.start,l)} <ArrowRight size={16} aria-hidden="true"/></Link>
   </div>
   <ol className="learn-steps">{learnStages.map((s,i)=><li key={s.id}><Link to={href(l,'learn',{stage:s.id})}><span className="learn-step-num" aria-hidden="true">{i+1}</span><strong>{local(s.name,l)}</strong><span>{local(s.goal,l)}</span><em>{local(s.time,l)}</em></Link></li>)}</ol>
  </section>
  <section className="brief start-brief reveal" aria-labelledby="brief-h">
   <div className="brief-title"><span className="kicker">{h('briefKicker')} · {displayDate(briefDate,l)}</span><h2 id="brief-h">{W('br',l)}</h2></div>
   <ol>{brief.map((b,i)=><li key={i}><span className="brief-num" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><strong>{local(b.q,l)}</strong><p>{local(b.a,l)}</p>{i===0||i===4?<SourceLinks ids={b.ids} l={l}/>:null}</li>)}</ol>
  </section>
  <section className="topic-cloud reveal" aria-labelledby="topics-h">
   <h2 id="topics-h">{h('topics')}</h2>
   <div className="topic-groups">{topicGroups.filter(g=>g.name!=='markets').map(g=><div key={g.name}><h3>{W(g.name,l)}</h3><ul>{g.topics.map(k=><li key={k}><Link to={k==='discovery'||k==='specialisation'?href(l,k):href(l,'catalog',{topic:k})}>{k==='discovery'?local(discoveryCards.title,l):k==='specialisation'?local(specialisation.title,l):label(k,l)}</Link></li>)}</ul></div>)}</div>
  </section>
  <section className="market-strip reveal" aria-labelledby="markets-h">
   <h2 id="markets-h">{h('marketsTitle')}</h2>
   <ul>{marketKeys.filter(k=>!chinaMarkets.includes(k)).map(k=><li key={k}><Link to={href(l,'market',{region:k})}><span>{label(k,l)}</span><ArrowUpRight size={18} aria-hidden="true"/></Link></li>)}</ul>
  </section>
  <nav className="home-next reveal" aria-labelledby="home-next-h">
   <h2 id="home-next-h">{local(homeNext,l)}</h2>
   <ul>{(['plan','practice','whatsNew'] as const).map(k=><li key={k}><Link to={href(l,k)}><span>{W(k,l)}</span><ArrowRight size={18} aria-hidden="true"/></Link></li>)}</ul>
  </nav>
 </div>;
}
function UpdateList({items,l}:{items:typeof sourceUpdates;l:Locale}){
 return <ul className="change-list">{items.map(u=><li key={u.title}><span className="change-meta">{u.kind&&<span className={`state ${u.kind==='released'?'ok':'info'}`}>{F(u.kind,l)}</span>}<time dateTime={u.date}>{displayDate(u.date,l)}</time></span><a href={u.url} target="_blank" rel="noopener noreferrer" lang="en"><strong>{u.title}</strong> <ArrowUpRight size={14} aria-hidden="true"/></a><p lang="en">{u.summary}</p>{u.ids&&<SourceLinks ids={u.ids} l={l}/>}</li>)}</ul>;
}
const inWindow=(d:string)=>d.length===10&&d>=reviewWindow.start&&d<=reviewWindow.end;
function WhatsNew({l}:{l:Locale}) {
 const thisWeek=sourceUpdates.filter(u=>inWindow(u.date));
 const earlier=sourceUpdates.filter(u=>!inWindow(u.date));
 const covered=new Set(thisWeek.flatMap(u=>u.ids??[]));
 const fresh=resources.filter(r=>r.added===checkDate&&!covered.has(r.id));
 return <>
  <div className="page-head"><div><span className="edition">{F('reviewed',l)} · {displayDate(checkDate,l)}</span><h1 id="week-h">{W('week',l)}</h1></div></div>
  <p className="fine">{F('weekWindow',l)}: <time dateTime={reviewWindow.start}>{displayDate(reviewWindow.start,l)}</time> – <time dateTime={reviewWindow.end}>{displayDate(reviewWindow.end,l)}</time> (AEDT)</p>
  {thisWeek.length>0&&<section className="guide-section" aria-labelledby="released-h"><h2 id="released-h">{F('releasedThisWeek',l)}</h2><p className="guide-note">{F('releasedNote',l)}</p><UpdateList items={thisWeek} l={l}/></section>}
  {fresh.length>0&&<section className="guide-section" aria-labelledby="fresh-h"><h2 id="fresh-h">{F('newToHub',l)}</h2><p className="guide-note">{F('newToHubNote',l)}</p><ul className="result-list">{fresh.map(r=><Row key={r.id} r={r} l={l}/>)}</ul></section>}
  {earlier.length>0&&<section className="guide-section" aria-labelledby="earlier-h"><h2 id="earlier-h">{F('earlierUpdates',l)}</h2><UpdateList items={earlier} l={l}/></section>}
  <p className="fine">{W('traffic',l)}</p>
  <section className="week-board" aria-label={W('section',l)}><ul className="signals">{dashboard.map(k=>{const special=['highlights','changes','language'].includes(k); const topic=k==='highlights'?'recent':k; const v=k==='changes'?'history':k==='language'?'language':'catalog'; return <li key={k}><Link to={href(l,v,v==='catalog'?{topic}:{})}><span className={`signal ${k==='fund'?'review':k==='fin'?'cost':''}`} aria-hidden="true"/><span>{special?W(k,l):label(k,l)}</span><ArrowUpRight size={15} aria-hidden="true"/></Link></li>;})}</ul></section>
 </>;
}
const PAGE_LINKS:Record<string,{view:string;params?:Record<string,string>;title:(l:Locale)=>string}>={
 'page:discovery':{view:'discovery',title:l=>local(discoveryCards.title,l)},
 'page:nifty':{view:'catalog',params:{topic:'nifty'},title:l=>local(nifty.title,l)},
 'page:specialisation':{view:'specialisation',title:l=>local(specialisation.title,l)},
};
function PlanCell({ids,l}:{ids:string[];l:Locale}){
 const items=ids.flatMap(id=>{const page=PAGE_LINKS[id];if(page)return [<li key={id}><Link to={href(l,page.view,page.params)}>{page.title(l)}</Link></li>];const r=resourceMap.get(id);return r?[<li key={id}><Link to={href(l,'catalog',{asset:id})} state={{returnSearch:`?view=plan&lang=${l}`}}>{resourceTitle(r,l)}</Link></li>]:[];});
 return items.length?<ul className="plan-cell">{items}</ul>:<span className="fine">—</span>;
}
function Plan({l}:{l:Locale}){
 return <article className="reading-page plan-page">
  <div className="page-head"><h1 id="plan-h">{W('plan',l)}</h1></div>
  <div className="plan-phases">{plan.map(x=><section key={x.name[0]}><h2>{local(x.name,l)}</h2><p>{local(x.summary,l)}</p></section>)}</div>
  <div className="table-wrap"><table className="plan-table" aria-labelledby="plan-h"><thead><tr><th scope="col"><span className="sr-only">{W('type',l)}</span></th>{plan.map(x=><th scope="col" key={x.name[0]}>{local(x.name,l).split(/[·：:]/)[0].trim()}</th>)}</tr></thead>
   <tbody>{planActions.map(a=><tr key={a}><th scope="row">{F(a,l)}</th>{planGrid[a].map((ids,i)=><td key={i}><PlanCell ids={ids} l={l}/></td>)}</tr>)}</tbody></table></div>
  <p className="notice">{F('claimNote',l)}</p>
 </article>;
}
const filterKeys=['product','type','persona','stage','industry','access','resourceLang','region','source','status'] as const;
const mainFilters=['product','type','region','resourceLang'] as const;
const extraFilters=filterKeys.filter(key=>!mainFilters.some(primary=>key===primary));
const refinements=['More filters','その他の絞り込み','필터 더 보기','更多筛选条件','更多篩選條件'] as const;
function FilterSelect({filter,l,p,edit}:{filter:typeof filterKeys[number];l:Locale;p:URLSearchParams;edit:(key:string,value:string)=>void}){
 const display=(value:string)=>filter==='resourceLang'?langs[value as ResourceLanguage]:label(value,l);
 const options=[...new Set(resources.flatMap(r=>valueFor(r,filter)))].sort((a,b)=>display(a).localeCompare(display(b),l));
 return <label><span>{W(filter==='stage'?'when':filter==='resourceLang'?'lang':filter,l)}</span><select value={p.get(filter)??''} onChange={e=>edit(filter,e.target.value)}><option value="">{W('all',l)}</option>{options.map(value=><option key={value} value={value}>{display(value)}</option>)}</select></label>;
}
function valueFor(r:Resource,k:string){return k==='resourceLang'?Object.keys(r.versions):k==='persona'?r.persona.split(','):k==='region'?[...new Set([r.region,...(r.markets??[]),...(matchesRegion(r,'gc')?['gc']:[])])]:[String(r[k as keyof Resource]??'')];}
function Catalogue({l}:{l:Locale}){
 const [p,set]=useSearchParams();const q=p.get('q')??'';const requestedTopic=p.get('topic')??'';const topic=[...topics,'recent'].includes(requestedTopic)?requestedTopic:'';const edit=(key:string,value:string)=>{const next=new URLSearchParams(p);if(value)next.set(key,value);else next.delete(key);set(next);};
 const filtered=useMemo(()=>{
  let rows=resources.filter(r=>topic==='recent'?Boolean(r.updated):!topic||r.sections.includes(topic));
  rows=searchResources(rows,q).filter(r=>filterKeys.every(k=>!p.get(k)||valueFor(r,k).includes(p.get(k)!))&&(!p.get('added')||r.added>=p.get('added')!)&&(!p.get('updated')||(Boolean(r.updated)&&r.updated>=p.get('updated')!)));
  return topic==='recent'?rows.sort((a,b)=>b.updated.localeCompare(a.updated)):rows;
 },[p,q,topic]);
 const selected=p.get('asset');const record=selected?resourceMap.get(selected):undefined;
 const title=topic==='recent'?W('newest',l):topic?label(topic,l):p.get('region')?label(p.get('region')!,l):W('catalog',l);
 const region= p.get('region');
 if(record) return <Detail r={record} l={l}/>;
 if(topic==='nifty') return <NiftyPage l={l}/>;
 if(topic==='m365'&&p.get('listing')!=='1') return <M365Page l={l}/>;
 return <><div className="page-head"><h1>{title}</h1>{topic==='skills'&&<Button asChild><a href="https://www.skilling-hub.com/" target="_blank" rel="noopener noreferrer">{W('skillingHub',l)}<ArrowUpRight size={16} aria-hidden="true"/></a></Button>}{topic==='demos'&&<Button asChild><a href="https://aka.ms/cdx" target="_blank" rel="noopener noreferrer">{W('demoPortal',l)}<ArrowUpRight size={16} aria-hidden="true"/></a></Button>}</div>
 {topic==='workshop'&&<p className="notice"><Link to={href(l,'discovery')}>{local(discoveryCards.title,l)}</Link></p>}{topic==='fund'&&<p className="notice">{W('traffic',l)}</p>}{region&&<p className="notice">{W('marketNote',l)}</p>}{topic==='fin'&&<div className="notice"><p>{local(financeDiscovery,l)}</p><Link to={href(l,'practice',{path:'cost'})}>{local(paths.find(x=>x.k==='cost')!.name,l)}</Link></div>}
 <section aria-label={W('moreFilters',l)} className="catalog-tools">
  <div className="filter-grid primary-filters">{mainFilters.map(filter=><FilterSelect key={filter} filter={filter} p={p} edit={edit} l={l}/>)}</div>
  <details className="filters" open={extraFilters.some(k=>p.has(k))||p.has('added')||p.has('updated')||undefined}>
   <summary>{local(refinements,l)} <ChevronDown size={15} aria-hidden="true"/></summary>
   <div className="filter-grid">{extraFilters.map(filter=><FilterSelect key={filter} filter={filter} p={p} edit={edit} l={l}/>)}<label><span>{W('added',l)} / {W('since',l)}</span><Input type="date" value={p.get('added')??''} onChange={e=>edit('added',e.target.value)}/></label><label><span>{W('published',l)} / {W('since',l)}</span><Input type="date" value={p.get('updated')??''} onChange={e=>edit('updated',e.target.value)}/></label></div>
  </details>
 </section>
 <div className="section-heading catalogue-results"><h2 aria-live="polite">{new Intl.NumberFormat(l).format(filtered.length)} {W('results',l)}</h2>{[...filterKeys,'q','added','updated'].some(key=>p.has(key))&&<Link to={href(l,'catalog',topic?{topic,...(topic==='m365'?{listing:'1'}:{})}:{})}>{W('clear',l)}</Link>}</div>{filtered.length?<ul className="result-list">{filtered.map(r=><Row r={r} l={l} key={r.id}/>)}</ul>:<p className="notice">{W('empty',l)}</p>}</>;
}
function returnDestination(state:unknown,l:Locale) {
 const origin=state&&typeof state==='object'&&'returnSearch' in state&&typeof state.returnSearch==='string'&&state.returnSearch.startsWith('?')?new URLSearchParams(state.returnSearch):null;
 const view=origin?.get('view')??(origin?'home':'catalog');
 const region=origin?.get('region')??'';
 const topic=origin?.get('topic')??'';
 if(view==='market'&&marketKeys.includes(region))return {title:label(region,l),path:href(l,'market',{region})};
 if(view==='home'||view==='practice'||view==='search'||view==='plan'){
  const params:Record<string,string>={};
  const key=view==='search'?'q':view==='practice'?'path':'';
  const value=key?origin?.get(key):null;
  if(value)params[key]=value;
  return {title:W(view==='search'?'searchResults':view,l),path:href(l,view,params)};
 }
 if(view==='catalog'&&origin){
  const params:Record<string,string>={};
  for(const key of ['topic','listing','q',...filterKeys,'added','updated']){const value=origin.get(key);if(value)params[key]=value;}
  return {title:topics.includes(topic)?label(topic,l):marketKeys.includes(region)?label(region,l):W('catalog',l),path:href(l,'catalog',params)};
 }
 return {title:W('catalog',l),path:href(l,'catalog')};
}
function Detail({r,l}:{r:Resource;l:Locale}){
 const {state}=useLocation();
 const destination=returnDestination(state,l);
 const localized=r.original!==l;const summary=showSummary(r,l);
 return <article className="detail"><Link className="detail-back" to={destination.path}><ArrowLeft size={16} aria-hidden="true"/> {destination.title}</Link><div className="page-head"><h1>{resourceTitle(r,l)}</h1></div><div className="detail-badges"><Badge k={r.access} l={l}/><Badge k={r.status} l={l}/></div>{summary&&<><h2 className="detail-label">{F('what',l)}</h2><p className="lead">{local(r.description,l)}</p></>}{why[r.id]&&<><h2 className="detail-label">{F('why',l)}</h2><p lang="en">{why[r.id]}</p></>}{localized&&<p className="fine">{summary?`${W('machine',l)} · `:''}{W('original',l)}: {langs[r.original]}{r.title!==resourceTitle(r,l)&&<> — <span lang={r.original}>{r.title}</span></>}</p>}
 <Button asChild><a href={r.versions[l]??r.url} target="_blank" rel="noreferrer">{W('originalSource',l)} <ArrowUpRight size={16} aria-hidden="true"/></a></Button>
 <dl className="detail-grid">{([['product',label(r.product,l)],['type',label(r.type,l)],['who',r.persona.split(',').map(k=>label(k,l)).join(', ')],['access',label(r.access,l)],['languages',Object.keys(r.versions).map(k=>langs[k as ResourceLanguage]).join(', ')],['when',label(r.stage,l)],['industry',label(r.industry,l)],['region',(r.markets??[r.region]).map(k=>label(k,l)).join(', ')],['source',r.publisher],['published',displayDate(r.updated,l)],['checked',displayDate(r.checked,l)],['added',displayDate(r.added,l)]]).map(([k,v])=><div key={k}><dt>{flow[k]?F(k,l):W(k,l)}</dt><dd>{v}</dd></div>)}</dl>
 {needs[r.id]&&<><h2>{F('needs',l)}</h2><ul className="need-list">{needs[r.id].map(n=><li key={n}>{F(n,l)}</li>)}</ul></>}{summary&&<><h2>{W('requirements',l)}</h2><p lang="en">{r.requirements}</p></>}{r.finops&&l==='en'&&<p><strong>{r.finops.meter}</strong> · {r.finops.tasks}</p>}
 {r.events&&<section className="guide-section"><h2>{M('marketSchedule',l)}</h2><ul className="source-links">{r.events.map(e=><li key={e.start}><EventDate event={e} l={l}/></li>)}</ul></section>}
 <h2>{W('translations',l)}</h2><ul className="source-links">{resourceLanguages.map(k=>{const u=r.versions[k];return u&&<li key={k}><a href={u} target="_blank" rel="noreferrer">{langs[k]}</a></li>;})}</ul>
 {r.related.length>0&&<><h2>{W('related',l)}</h2><SourceLinks ids={r.related} l={l}/></>}</article>;
}
function MarketPage({l,market}:{l:Locale;market:string}){
 const rows=resources.filter(r=>matchesRegion(r,market));
 const now=Date.now();
 const eventOrder=(r:Resource)=>Math.min(...(r.events??[]).map(e=>Date.parse(e.start)));
 const dated=(isUpcoming:boolean)=>rows.flatMap(r=>{
  const events=r.events?.filter(e=>(Date.parse(e.end)>=now)===isUpcoming);
  return events?.length?[{...r,events}]:[];
 });
 const upcoming=dated(true).sort((a,b)=>eventOrder(a)-eventOrder(b));
 const past=dated(false).sort((a,b)=>eventOrder(b)-eventOrder(a));
 const groups:[string,Resource[]][]=[
  ['upcoming',upcoming],
  ['evidence',rows.filter(r=>r.type==='case')],
  ['localTeams',rows.filter(r=>r.type==='news'||r.id==='ja'||r.id==='in-first-movers')],
  ['localGuides',rows.filter(r=>!r.events&&!['case','news'].includes(r.type)&&!['ja','in-first-movers'].includes(r.id))],
  ['past',past],
 ];
 return <article className="reading-page market-page">
  <div className="page-head"><h1>{label(market,l)}</h1></div>
  {(market==='gc'||market==='cn')&&<p className="page-lead">{M(market==='gc'?'gcNote':'cnNote',l)}</p>}
  {(market==='gc'||chinaMarkets.includes(market))&&<nav aria-label={label('gc',l)} className="market-nav">
   {(market==='gc'?chinaMarkets:['gc',...chinaMarkets]).map(k=><Link key={k} aria-current={k===market?'page':undefined} to={href(l,'market',{region:k})}>{label(k,l)}</Link>)}
  </nav>}
  {groups.map(([key,list])=>list.length>0&&<section key={key} className="guide-section" aria-labelledby={`market-${key}`}>
    <h2 id={`market-${key}`}>{M(key,l)}</h2><ul className="result-list">{list.map(r=><Row key={r.id} r={r} l={l} calendar={key==='upcoming'||key==='past'}/>)}</ul>
  </section>)}
  <p className="reading-link"><Link to={href(l,'catalog',{region:market})}>{M('openCatalogue',l)} <ArrowRight size={16} aria-hidden="true"/></Link></p>
 </article>;
}
function Practice({l}:{l:Locale}){
 const [p]=useSearchParams();const current=paths.find(x=>x.k===(p.get('path')??'start'))??paths[0];
 return <><div className="page-head"><h1>{W('practice',l)}</h1></div><div className="practice-layout"><nav className="path-list" aria-label={W('practice',l)}>{paths.map(x=><Link key={x.k} to={href(l,'practice',{path:x.k})} aria-current={current.k===x.k?'page':undefined}>{local(x.name,l)}</Link>)}</nav><section className="path-content"><h2>{local(current.name,l)}</h2>{current.k==='demo'&&<><h3>{W('prompt',l)}</h3><blockquote>{local(practicePrompt,l)}</blockquote></>}{current.k==='cost'&&<p>{local(financeDiscovery,l)}</p>}{current.k==='fund'&&<p className="notice">{W('traffic',l)}</p>}<ol className="sequence">{current.ids.map(id=>{const r=resourceMap.get(id);return r?<Row r={r} l={l} key={id}/>:null;})}</ol></section></div><section className="plan"><h2>{W('steps',l)}</h2><div>{plan.map(x=><article key={x.name[0]}><h3>{local(x.name,l)}</h3><p>{local(x.summary,l)}</p><SourceLinks ids={x.ids} l={l}/></article>)}</div></section></>;
}
function Language({l}:{l:Locale}){return <><div className="page-head"><h1>{W('language',l)}</h1></div><p className="notice">{W('uncertainty',l)}</p><div className="table-wrap"><table className="lang-table"><caption className="sr-only">{W('language',l)}</caption><thead><tr><th scope="col">{W('product',l)}</th><th scope="col">{W('status',l)}</th><th scope="col">{W('sourceEvidence',l)}</th></tr></thead><tbody>{languageRows.map(x=><tr key={x.name[0]}><th scope="row">{local(x.name,l)}</th><td>{local(x.support,l)}</td><td><SourceLinks ids={x.ids} l={l}/></td></tr>)}</tbody></table></div><section className="notice"><h2>{W('prompt',l)}</h2><p>{local(practicePrompt,l)}</p></section><section className="notice"><h2>{W('glossary',l)}</h2><ul><li>Copilot Cowork</li><li>Copilot Studio</li><li>Copilot Credits</li><li>{label('agent',l)}</li><li>Nifty Fifty</li></ul></section></>;}
function History({l}:{l:Locale}){
 const dates=[...new Set(changelog.map(c=>c.date))].sort().reverse();
 return <><div className="page-head"><div><span className="edition">{F('reviewed',l)} · {displayDate(checkDate,l)}</span><h1>{W('history',l)}</h1></div></div>
  {dates.length?dates.map(d=><section key={d} className="guide-section" aria-labelledby={`log-${d}`}><h2 id={`log-${d}`}>{F('reviewLog',l)}: {displayDate(d,l)}</h2><ul className="change-list">{changelog.filter(c=>c.date===d).map(c=><li key={c.title}><span className="change-meta"><span className={`state ${c.kind==='add'?'ok':c.kind==='remove'?'danger':'info'}`}>{F(c.kind,l)}</span></span><strong lang="en">{c.title}</strong>{c.ids.length>0&&<SourceLinks ids={c.ids} l={l}/>}</li>)}</ul></section>)
  :<section className="history"><CircleHelp aria-hidden="true" size={20}/><div><h2>{W('baseline',l)} / {displayDate(baselineDate,l)}</h2><p>{W('historyNone',l)}</p></div></section>}
  <p className="reading-link"><Link to={href(l,'catalog',{topic:'recent'})}>{W('newest',l)} <ArrowRight size={16} aria-hidden="true"/></Link></p>
  <section className="edition-report"><h2>{W('report',l)}: {displayDate(briefDate,l)}</h2>{brief.map(b=><article key={b.q[0]}><h3>{local(b.q,l)}</h3><p>{local(b.a,l)}</p><SourceLinks ids={b.ids} l={l}/></article>)}</section></>;
}
function DiscoveryPage({l}:{l:Locale}) {
 const copy=<K extends keyof typeof discoveryCards>(k:K)=>local(discoveryCards[k],l);
 return <article className="discovery-page">
  <div className="page-head"><h1>{copy('title')}</h1></div>
  <p className="discovery-intro">{copy('intro')}</p>
  <section aria-labelledby="discovery-steps"><h2 id="discovery-steps">{copy('workshop')}</h2>
   <ol className="discovery-steps">{discoverySteps.map(step=><li key={step.title[0]}><h3>{local(step.title,l)}</h3><p>{local(step.body,l)}</p></li>)}</ol>
  </section>
  <section className="notice discovery-output"><h2>{copy('outputTitle')}</h2><p>{copy('output')}</p></section>
  <section className="discovery-examples" aria-labelledby="discovery-examples"><h2 id="discovery-examples">{copy('examples')}</h2>
   <ul>{discoveryExamples.map(ex=><li key={ex.name}><a href={ex.url} target="_blank" rel="noopener noreferrer"><strong>{ex.name}</strong><span>{ex.source} <span aria-hidden="true">·</span> {langs[ex.lang]}</span><ArrowUpRight aria-hidden="true" size={17}/></a></li>)}</ul>
  </section>
  <section className="discovery-related"><h2>{copy('next')}</h2><SourceLinks ids={['nifty','success','secure','billing']} l={l}/></section>
 </article>;
}
function M365Page({l}:{l:Locale}) {
 const groups=[['presentationList',['customer-pitch','smb-decks','secure-ai-deck','exec-deck']],['learnList',['readiness-module','secure','fasttrack','copilot-admin-reports','copilot-analytics','success']]] as const;
 return <article className="reading-page m365-page">
  <div className="page-head"><h1>{label('m365',l)}</h1></div><p className="page-lead">{W('m365Intro',l)}</p>
  <div className="resource-columns">{groups.map(([title,ids])=><section key={title} aria-labelledby={title}><h2 id={title}>{W(title,l)}</h2><ul className="result-list">{ids.map(id=>{const r=resourceMap.get(id);return r&&<Row key={id} r={r} l={l}/>;})}</ul></section>)}</div>
  <p className="reading-link"><Link to={href(l,'catalog',{topic:'m365',listing:'1'})}>{W('allM365',l)} <ArrowRight size={16} aria-hidden="true"/></Link></p>
 </article>;
}
function SpecialisationPage({l}:{l:Locale}){
 const w=(k:keyof typeof specialisation)=>local(specialisation[k],l);
 return <article className="reading-page specialisation-page">
  <div className="page-head"><h1>{w('title')}</h1></div><p className="page-lead">{w('intro')}</p>
  <a className="editorial-link" href={requirementsURLs[l]} target="_blank" rel="noopener noreferrer">{w('requirements')} <ArrowUpRight size={16} aria-hidden="true"/></a>
  {l!=='en'&&<p className="fine">{w('english')}</p>}
  <section className="guide-section" aria-labelledby="specialisation-steps"><h2 id="specialisation-steps">{w('how')}</h2><ol className="guide-steps" lang="en">{earning.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol></section>
  <section className="guide-section" aria-labelledby="specialisation-benefits"><h2 id="specialisation-benefits">{w('benefits')}</h2><dl className="guide-list" lang="en">{specialityBenefits.map(([title,body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
   <a className="editorial-link" href={benefitsURL} target="_blank" rel="noopener noreferrer">{w('benefitGuide')} <ArrowUpRight size={16} aria-hidden="true"/></a></section>
  <p className="fine">{F('reviewed',l)}: <time dateTime={checkDate}>{displayDate(checkDate,l)}</time> · <a href={specialisationOverview} target="_blank" rel="noopener noreferrer">Microsoft Learn</a></p>
 </article>;
}
function NiftyPage({l}:{l:Locale}) {
 const [p]=useSearchParams();const item=p.get('scenario');
 useEffect(()=>{if(!item)return;const el=document.getElementById(`scenario-${item}`);if(el){el.scrollIntoView({block:'center'});el.querySelector('summary')?.focus({preventScroll:true});}},[item]);
 const w=(k:keyof typeof nifty)=>local(nifty[k],l);
 return <article className="reading-page nifty-page">
  <div className="page-head"><h1>{w('title')}</h1></div><p className="page-lead">{w('intro')}</p>
  <section className="guide-section" aria-labelledby="public-scenarios"><h2 id="public-scenarios">{w('examples')}</h2><p className="guide-note">{w('note')}</p>
   <div className="scenario-groups">{Object.entries(functions).map(([group,g])=><section className="scenario-group" key={group}><h3>{local(g,l)}</h3>{scenarios.filter(x=>x.group===group).map(x=><details key={x.id} id={`scenario-${x.id}`} open={item===x.id?true:undefined}><summary><span>{local(x.title,l)}</span><ChevronDown size={17} aria-hidden="true"/></summary><div><p>{local(x.detail,l)}</p><a href={galleryURL} target="_blank" rel="noopener noreferrer">{w('gallery')} <ArrowUpRight size={14} aria-hidden="true"/></a></div></details>)}</section>)}</div>
  </section>
  <section className="guide-section deck-footer" aria-labelledby="partner-nifty-deck"><h2 id="partner-nifty-deck">{w('deckSection')}</h2><Button asChild><a href={partnerNiftyDeck} target="_blank" rel="noopener noreferrer">{w('deck')} <ArrowUpRight size={16} aria-hidden="true"/></a></Button></section>
 </article>;
}
function LearnLink({item,l}:{item:LearnItem;l:Locale}){
 const kind=<span className={`learn-kind kind-${item.kind}`}>{local(learnCopy[item.kind],l)}</span>;
 const meta=<span className="learn-meta">{item.duration&&<span>{item.duration}</span>}{item.level&&<span>{local(learnCopy[item.level],l)}</span>}</span>;
 if(item.ref==='page:nifty'||item.ref==='page:specialisation'){
  const isNifty=item.ref==='page:nifty';
  return <Link to={isNifty?href(l,'catalog',{topic:'nifty'}):href(l,'specialisation')}>{kind}<strong>{isNifty?local(nifty.title,l):local(specialisation.title,l)}</strong>{meta}<ArrowRight className="learn-go" size={17} aria-hidden="true"/></Link>;
 }
 const r=item.ref?resourceMap.get(item.ref):undefined;
 if(r) return <Link to={href(l,'catalog',{asset:r.id})} state={{returnSearch:`?view=learn&lang=${l}`}}>{kind}<strong>{resourceTitle(r,l)}</strong>{meta}{item.note&&<span className="learn-note">{local(item.note,l)}</span>}<ArrowRight className="learn-go" size={17} aria-hidden="true"/></Link>;
 return <a href={item.url} target="_blank" rel="noopener noreferrer">{kind}<strong lang="en">{item.title}</strong>{meta}{item.note&&<span className="learn-note">{local(item.note,l)}</span>}<ArrowUpRight className="learn-go" size={17} aria-hidden="true"/></a>;
}
function Learn({l}:{l:Locale}){
 const [p,set]=useSearchParams();
 const role=learnRoles.includes(p.get('role') as LearnRole)?p.get('role') as LearnRole:null;
 const stage=p.get('stage');
 useEffect(()=>{if(!stage)return;document.getElementById(`stage-${stage}`)?.scrollIntoView({block:'start'});},[stage]);
 const pick=(r:LearnRole|null)=>{const next=new URLSearchParams(p);next.delete('stage');if(r)next.set('role',r);else next.delete('role');set(next,{replace:true});};
 const c=(k:string)=>local(learnCopy[k],l);
 return <article className="learn-page">
  <header className="learn-hero">
   <div className="hero-aurora" aria-hidden="true"><span/><span/><span/><span/></div>
   <p className="eyebrow"><span className="spark" aria-hidden="true"/>{c('kicker')}</p>
   <h1>{c('title')}</h1>
   <p className="hero-lead">{c('intro')}</p>
   <div className="role-picker" role="group" aria-label={c('role')}>
    <span className="role-label">{c('role')}</span>
    <button type="button" aria-pressed={!role} onClick={()=>pick(null)}>{c('all')}</button>
    {learnRoles.map(r=><button key={r} type="button" aria-pressed={role===r} onClick={()=>pick(r)}>{c(r)}</button>)}
   </div>
  </header>
  <ol className="journey">{learnStages.map((s,i)=>{
   const hits=role?s.items.filter(it=>it.roles.includes(role)).length:s.items.length;
   return <li key={s.id} id={`stage-${s.id}`} className="journey-stage" data-empty={role&&!hits?'true':undefined}>
    <div className="journey-node" aria-hidden="true">{i+1}</div>
    <section className="journey-card" aria-labelledby={`stage-h-${s.id}`}>
     <div className="journey-head">
      <span className="journey-kicker">{c('stage')} {i+1} · {local(s.time,l)}</span>
      <h2 id={`stage-h-${s.id}`}>{local(s.name,l)}</h2>
      <p className="journey-goal">{local(s.goal,l)}</p>
      <p className="journey-outcome"><span>{c('outcome')}</span>{local(s.outcome,l)}</p>
     </div>
     <ul className="learn-items">{s.items.map((it,j)=>{const on=!role||it.roles.includes(role);return <li key={j} data-dim={on?undefined:'true'}>{role&&on&&<span className="learn-flag">{c('recommended')}</span>}<LearnLink item={it} l={l}/></li>;})}</ul>
     {s.id==='certify'&&<p className="fine">{c('certNote')}</p>}
    </section>
   </li>;})}
  </ol>
  <p className="fine learn-checked">{F('reviewed',l)}: <time dateTime={checkDate}>{displayDate(checkDate,l)}</time> · {c('checked')}</p>
 </article>;
}
const matchPage=(v:string,q:string)=>normalize(q).split(/\s+/).filter(Boolean).every(part=>normalize(v).includes(part));
function HubSearchPage({l}:{l:Locale}){
 const [p]=useSearchParams();const q=p.get('q')?.trim()??'';
 const qForSearch=q.replace(/speciali[sz]ation/ig,'specialisation');
 const matchingResources=q?searchResources(resources,q):[];
 const pages=[
  ...primaryViews.map(k=>({k,title:ui[k]??learnCopy.nav,text:[...(ui[k]??[...learnCopy.nav,...learnCopy.title,...learnCopy.intro,...learnStages.flatMap(s=>[...s.name,...s.goal])]),...(k==='whatsNew'||k==='history'?brief.flatMap(b=>[...b.q,...b.a]):k==='language'?languageRows.flatMap(x=>[...x.name,...x.support]):k==='practice'?plan.flatMap(x=>[...x.name,...x.summary]):[])].join(' '),to:href(l,k)})),
  ...topicGroups.filter(x=>x.name!=='markets').flatMap(x=>x.topics).filter(k=>!['discovery','specialisation','nifty'].includes(k)).map(k=>({k,title:locales.map(c=>label(k,c)),text:[k,...locales.map(c=>label(k,c)),...(k==='m365'?ui.m365Intro:[])].join(' '),to:href(l,'catalog',{topic:k})})),
  ...marketKeys.map(k=>({k,title:locales.map(c=>label(k,c)),text:[...locales.map(c=>label(k,c)),marketAliases[k]??''].join(' '),to:href(l,'market',{region:k})})),
  {k:'discovery',title:discoveryCards.title,text:[...Object.values(discoveryCards).flat(),...discoverySteps.flatMap(s=>[...s.title,...s.body])].join(' '),to:href(l,'discovery')},
  {k:'specialisation',title:specialisation.title,text:['specialisation specialization certification badge Copilot Credit Capacity Packs credits',...Object.values(specialisation).flat(),...earning.flat(),...specialityBenefits.flat()].join(' '),to:href(l,'specialisation')},
  {k:'nifty',title:nifty.title,text:[...Object.values(nifty).flat()].join(' '),to:href(l,'catalog',{topic:'nifty'})},
  ...paths.map(x=>({k:x.k,title:x.name,text:x.name.join(' '),to:href(l,'practice',{path:x.k})})),
 ];
 const matchingPages=q?pages.filter(x=>matchPage(x.text,qForSearch)):[];
 const matchingScenarios=q?scenarios.filter(x=>matchPage([x.id,...x.title,...x.detail,...functions[x.group]].join(' '),q)):[];
 const total=matchingResources.length+matchingPages.length+matchingScenarios.length;
 return <section className="reading-page search-page"><div className="page-head"><h1>{W('searchResults',l)}</h1></div>
  {q&&<p className="guide-note" aria-live="polite">{new Intl.NumberFormat(l).format(total)} · <bdi>{q}</bdi></p>}
  {!total&&<p className="notice">{W('noSearch',l)}</p>}
  {matchingPages.length>0&&<section className="guide-section"><h2>{W('pages',l)}</h2><ul className="inline-results">{matchingPages.map(x=><li key={x.to}><Link to={x.to}>{x.title[locales.indexOf(l)]}<ArrowRight size={16} aria-hidden="true"/></Link></li>)}</ul></section>}
  {matchingScenarios.length>0&&<section className="guide-section"><h2>{W('scenarios',l)}</h2><ul className="inline-results">{matchingScenarios.map(x=><li key={x.id}><Link to={href(l,'catalog',{topic:'nifty',scenario:x.id})}>{local(x.title,l)}<ArrowRight size={16} aria-hidden="true"/></Link></li>)}</ul></section>}
  {matchingResources.length>0&&<section className="guide-section"><h2>{W('catalog',l)}</h2><ul className="result-list">{matchingResources.map(r=><Row key={r.id} r={r} l={l}/>)}</ul></section>}
 </section>;
}
export function HomePage(){
 const [p]=useSearchParams();const l=getLanguage(p);const view=p.get('view');const market=p.get('region')??'';
 return <div className="hub-page">{view==='market'&&marketKeys.includes(market)?<MarketPage l={l} market={market}/>:view==='search'?<HubSearchPage l={l}/>:view==='specialisation'?<SpecialisationPage l={l}/>:view==='discovery'?<DiscoveryPage l={l}/>:view==='whatsNew'?<WhatsNew l={l}/>:view==='catalog'?<Catalogue l={l}/>:view==='practice'?<Practice l={l}/>:view==='history'?<History l={l}/>:view==='plan'?<Plan l={l}/>:view==='language'?<Language l={l}/>:view==='learn'?<Learn l={l}/>:<Home l={l}/>}</div>;
}
export default HomePage;
