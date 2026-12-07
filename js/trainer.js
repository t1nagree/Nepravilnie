window.Trainer={
 groups(){return Array.from({length:Math.ceil(VERBS.length/12)},(_,i)=>VERBS.slice(i*12,(i+1)*12));},
 normalize(s){return String(s||'').trim().toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,'');},
 variants(s){return String(s||'').split('/').map(x=>this.normalize(x));},
 accepts(input,source){return this.variants(source).includes(this.normalize(input));},
 due(){return VERBS.map((v,i)=>({v,i,p:Store.entry(i)})).filter(x=>x.p.status!=='mastered'||Date.now()-x.p.last>86400000).sort((a,b)=>a.p.last-b.p.last);}
};