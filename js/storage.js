(() => {
 const KEY='iv48_state_v1';
 const fresh=()=>({progress:{},answers:0,correct:0,wrong:0,seconds:0,favorites:[],streak:0,lastDay:null,examHistory:[],sound:true,rate:0.88});
 let state;
 try{state={...fresh(),...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{state=fresh();}
 const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
 const get=()=>state;
 const entry=(i)=>state.progress[i]||(state.progress[i]={status:'new',correct:0,wrong:0,last:0});
 const mark=(i,ok)=>{let p=entry(i);p.correct+=ok?1:0;p.wrong+=ok?0:1;p.last=Date.now();p.status=p.correct>=4&&p.wrong<=1?'mastered':p.correct>0?'learning':'review';state.answers++;state[ok?'correct':'wrong']++;save();};
 const mastered=()=>Object.values(state.progress).filter(p=>p.status==='mastered').length;
 const reset=()=>{state=fresh();save();};
 window.Store={get,save,entry,mark,mastered,reset};
})();