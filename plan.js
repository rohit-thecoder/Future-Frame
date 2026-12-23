export const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
export const progress=g=>Math.round(100*g.tasks.filter(t=>t.done).length/g.tasks.length)
export function plan(gs,p,start=new Date()){
let seen=new Set(),work=[],slots=[],cap=0
for(let g of gs.filter(g=>!g.pause).slice(0,p.n))for(let t of g.tasks){let k=t.name.trim().toLowerCase();if(!t.done&&!seen.has(k)){seen.add(k);work.push({...t,goal:g.title})}}
let d=new Date(start);d.setDate(d.getDate()+7*p.rest)
for(let i=0;i<3660&&day(d)<=p.end;i++,d.setDate(d.getDate()+1))if(p.days.includes(d.getDay())){cap+=Math.max(0,p.hours-p.busy)/p.days.length;slots.push([day(d),cap])}
let need=0;for(let t of work){need+=t.h;t.date=slots.find(s=>s[1]+1e-7>=need)?.[0]||'Delayed'}
return {work,need,cap,weeks:p.days.length?slots.length/p.days.length:0}
}
