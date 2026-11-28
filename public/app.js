const get=id=>document.getElementById(id);
function render(){
  try{
    const r=api.compare(get('original').value,get('edited').value,get('key').value);
    get('status').textContent=r.safe?'IDs verified for import':'Hold import for review';
    const entries=[];
    for(const [label,list] of [['Missing',r.missing],['Added',r.added],['Duplicate in original',r.originalDuplicates],['Duplicate in edit',r.duplicate]]){
      for(const id of list)entries.push(label+' · '+id+' | original records: '+(r.a.get(id)||[]).join(', ')+' | edited records: '+(r.b.get(id)||[]).join(', '));
    }
    get('detail').textContent=entries.join('\n') || 'Every original identifier occurs exactly once in both rosters.';
  }catch(e){get('status').textContent='Cannot verify import';get('detail').textContent=e.message;}
}
for(const side of ['original','edited'])get(side+'File').onchange=async e=>{if(e.target.files[0]){get(side).value=await e.target.files[0].text();render();}};
get('compare').onclick=render;document.addEventListener('input',render);render();
