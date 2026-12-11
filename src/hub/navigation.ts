import { primaryMarkets } from './market-data';
import { locales, type Locale } from './resources';
export const getLanguage=(p:URLSearchParams):Locale=>locales.includes(p.get('lang') as Locale)?p.get('lang') as Locale:'en';
export const href=(l:Locale,v:string,params:Record<string,string>={})=>`/?${new URLSearchParams({lang:l,view:v,...params})}`;
export const primaryViews=['home','learn','catalog','plan','practice','whatsNew','history','language'] as const;
export const topicGroups=[
 {name:'navProducts',topics:['m365','cowork','studio','agent']},
 {name:'navPractice',topics:['workshop','demos','nifty','proof','sales','offer','skills','specialisation','discovery']},
 {name:'navDelivery',topics:['technical','security','adopt','fund','fin']},
 {name:'markets',topics:primaryMarkets},
];
