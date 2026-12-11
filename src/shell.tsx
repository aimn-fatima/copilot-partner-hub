import { useEffect, useRef, useState } from 'react';
import { Outlet, useSearchParams, Link } from 'react-router-dom';
import { Globe2, Search, Menu } from 'lucide-react';
import { Input } from './ui';
import { label, langs, local, locales, type Locale } from './hub/resources';
import { chinaMarkets } from './hub/market-data';
import { getLanguage, href, primaryViews, topicGroups } from './hub/navigation';
import { ui } from './hub/editorial';
import { discoveryCards } from './hub/discovery-cards';
import { specialisation } from './hub/specialisation';
import { learnCopy } from './hub/learning';

export function AppShell(){
 const [p,setP]=useSearchParams();
 const [topicsOpen,setTopicsOpen]=useState(false);
 const l=getLanguage(p); const view=p.get('view')??'home'; const active=p.get('topic');
 const w=(k:string)=>local(ui[k]??(k==='learn'?learnCopy.nav:learnCopy[k]),l);
 const q=view==='search'?p.get('q')??'':'';
 const mainRef=useRef<HTMLElement>(null);
 const lastPage=useRef<string|null>(null);
 const scenario=p.get('scenario');
 const pageKey=JSON.stringify([view,active,p.get('asset'),p.get('path'),scenario,view==='market'?p.get('region'):null,q]);
 useEffect(()=>{
  const previous=lastPage.current;
  lastPage.current=pageKey;
  if(previous===null||previous===pageKey||scenario||p.get('stage'))return;
  window.scrollTo(0,0);
  mainRef.current?.focus({preventScroll:true});
 },[pageKey,scenario]);
 const topicLabel=(k:string)=>k==='discovery'?local(discoveryCards.title,l):k==='specialisation'?local(specialisation.title,l):label(k,l);
 const dest=(k:string)=>topicGroups[3].topics.includes(k)?href(l,'market',{region:k}):['discovery','specialisation'].includes(k)?href(l,k):href(l,'catalog',{topic:k});
 const selected=(k:string)=>active===k||view===k||p.get('region')===k||(k==='gc'&&chinaMarkets.includes(p.get('region')??''));
 return <div className="hub-shell" lang={l} data-view={view==="home"&&!p.get("asset")?"home":view==="learn"?"wide":"page"}>
  <a className="skip" href="#hub-content">{w('skip')}</a>
  <header className="hub-header">
   <div className="masthead">
    <Link className="identity" to={href(l,'home')}><span className="brand-dot" aria-hidden="true"/><span className="wordmark">Copilot</span><span className="brand-sub">Partner Resource Hub</span></Link>
    <form className="hub-search" role="search" onSubmit={e=>{e.preventDefault();const next=String(new FormData(e.currentTarget).get('q')??'').trim();if(next){setTopicsOpen(false);setP({lang:l,view:'search',q:next});window.scrollTo(0,0);}}}>
     <Input name="q" key={q} defaultValue={q} placeholder={w('globalSearch')} aria-label={w('globalSearch')} required/>
     <button type="submit" aria-label={w('go')}><Search size={18} aria-hidden="true"/></button>
    </form>
    <label className="locale"><Globe2 size={17} aria-hidden="true"/><span className="sr-only">{w('languageSelect')}</span><select value={l} onChange={e=>{const next=new URLSearchParams(p);next.set('lang',e.target.value as Locale);setP(next);}}>{locales.map(k=><option key={k} value={k}>{langs[k]}</option>)}</select></label>
   </div>
   <div className="hub-topline"><button className="topic-toggle" type="button" aria-controls="hub-topics" aria-expanded={topicsOpen} onClick={()=>setTopicsOpen(x=>!x)}><Menu size={17} aria-hidden="true"/>{w('navMenu')}</button>
    <nav className="top-nav" aria-label={w('navPrimary')}>{primaryViews.map(k=><Link key={k} to={href(l,k)} aria-current={k===view&&!active&&!p.get('region')?'page':undefined} onClick={()=>setTopicsOpen(false)}>{w(k)}</Link>)}</nav>
   </div>
  </header>
  <div className="hub-frame">
   <aside className="rail" id="hub-topics" data-open={topicsOpen}><nav aria-label={w('section')}>{topicGroups.map(g=><div key={g.name} className="nav-group"><h2>{w(g.name)}</h2><ul>{g.topics.map(k=><li key={k}><Link aria-current={selected(k)?'page':undefined} to={dest(k)} onClick={()=>setTopicsOpen(false)}>{topicLabel(k)}</Link></li>)}</ul></div>)}</nav></aside>
   <main id="hub-content" ref={mainRef} tabIndex={-1}><Outlet/></main>
  </div>
  <footer className="site-footer"><div className="footer-inner"><p className="footer-brand"><span className="brand-dot" aria-hidden="true"/>Copilot Partner Resource Hub</p><p>{w('footer')}</p></div></footer>
 </div>;
}
