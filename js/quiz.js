window.Quiz={
 make(mode='mixed',count=10){let ids=VERBS.map((_,i)=>i);
 if(mode==='random')ids.sort(()=>Math.random()-.5);
 if(mode==='mistakes')ids=ids.filter(i=>Store.entry(i).wrong>Store.entry(i).correct);
 return ids.slice(0,Math.min(count,ids.length)).map(i=>{let v=VERBS[i];let kinds=['v2','all'];if(!['—','-',''].includes(v.v3))kinds.push('v3');return {i,kind:mode==='mixed'?kinds[Math.floor(Math.random()*kinds.length)]:mode};});},
 check(i,kind,values){const v=VERBS[i];let fields=kind==='all'?['v2','v3']:[kind];let ok=fields.every(f=>f==='v3'&&['—','-',''].includes(v.v3)?true:Trainer.accepts(values[f],v[f]));Store.mark(i,ok);return ok;}
};
