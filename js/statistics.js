window.Stats={
 summary(){const s=Store.get(),statuses={new:0,learning:0,review:0,mastered:0};VERBS.forEach((_,i)=>statuses[Store.entry(i).status]++);return {...statuses,answers:s.answers,correct:s.correct,wrong:s.wrong,accuracy:s.answers?Math.round(s.correct/s.answers*100):0,hard:VERBS.map((v,i)=>({v,i,p:Store.entry(i)})).filter(x=>x.p.wrong).sort((a,b)=>b.p.wrong-a.p.wrong).slice(0,5)};}
};