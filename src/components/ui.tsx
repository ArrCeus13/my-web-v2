import type {ReactNode} from 'react';
import type {Lang,Copy} from '@/data/profile';
export function Section({id,num,title,description,lang,children}:{id:string;num:string;title:Copy;description?:Copy;lang:Lang;children:ReactNode}){return <section className="section" id={id}><div className="section-heading"><div><span className="eyebrow">{num} / {id.toUpperCase()}</span><h2>{title[lang]}</h2></div>{description&&<p>{description[lang]}</p>}</div>{children}</section>}
export function Tags({items}:{items:string[]}){return <div className="tags">{items.map(x=><span key={x}>{x}</span>)}</div>}
