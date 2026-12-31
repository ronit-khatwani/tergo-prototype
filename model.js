const spec = {"slug": "tergo", "company": "TerGo", "brand": "Small Footprint", "kind": "impact", "dark": "#183A2B", "accent": "#D7F5A4", "source": "https://tergo.io/your-carbon-footprint/", "purpose": "Carbon-awareness activity logging using transparent illustrative assumptions.", "hero": "Your climate diary", "value": "12.4 kg", "caption": "Illustrative weekly CO₂e", "section": "Log a lower-impact choice", "done": "Logged", "action": "Log choice", "unit": "kg", "items": [{"title": "Cycle to work", "meta": "Travel · 5 km", "amount": 1.2, "detail": "Illustrative avoided emissions estimate, not a verified carbon credit. Compare against a sample car trip.", "display": "1.2 kg"}, {"title": "Plant-based lunch", "meta": "Food · one meal", "amount": 0.8, "detail": "Illustrative comparison against a sample higher-emission meal; estimates vary.", "display": "0.8 kg"}, {"title": "Efficient lighting", "meta": "Home · daily", "amount": 0.3, "detail": "Log a lower-energy activity; actual savings depend on usage and energy source.", "display": "0.3 kg"}]};
function initial(){return {items:spec.items.map((i,id)=>({...i,id,done:false,note:'',quantity:0})),history:[]}}
function reduce(state,action){
 if(action.type==='reset')return initial();
 if(!['complete','undo'].includes(action.type)||!state.items.some(i=>i.id===action.id))return state;
 const quantity=Math.min(20,Math.max(1,Math.floor(Number(action.quantity)||1)));
 const items=state.items.map(i=>i.id===action.id?(action.type==='undo'?{...i,done:false,quantity:0,note:''}:{...i,done:true,quantity:spec.kind==='commerce'?quantity:1,note:String(action.note||'').slice(0,280)}):i);
 return {items,history:[...state.history,{id:action.id,type:action.type}]};
}
function summary(state){
 const done=state.items.filter(i=>i.done);return {done:done.length,pending:state.items.length-done.length,quantity:done.reduce((n,i)=>n+i.quantity,0),total:Math.round(done.reduce((n,i)=>n+i.amount*i.quantity,0)*100)/100}
}
function filterItems(state,query='',filter='All'){
 const q=String(query).trim().toLowerCase();return state.items.filter(i=>(filter==='All'||(filter==='Done'?i.done:!i.done))&&[i.title,i.meta,i.detail,i.note].some(s=>s.toLowerCase().includes(q)));
}
module.exports={spec,initial,reduce,summary,filterItems};
