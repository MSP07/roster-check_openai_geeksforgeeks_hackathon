'use strict';
function csv(input) {
  const text=input.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  const rows=[]; let row=[], field='', quoted=false, closed=false;
  function finish(){row.push(field); field=''; closed=false;}
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(quoted){
      if(ch==='"' && text[i+1]==='"'){field+='"';i++;}
      else if(ch==='"'){quoted=false;closed=true;}else field+=ch;
    }else if(ch===',') finish();
    else if(ch==='\n'){finish();rows.push(row);row=[];}
    else if(ch==='"' && !field && !closed) quoted=true;
    else if(ch==='"' || closed) throw Error('Malformed quoted CSV field');
    else field+=ch;
  }
  if(quoted) throw Error('Unclosed quoted field');
  if(field || row.length || closed){finish();rows.push(row);}
  return rows;
}
function compare(original,edited,key){
  function index(text){
    const [header,...rows]=csv(text);
    if(!header || header.filter(h=>h===key).length!==1) throw Error('Choose an identifier column present exactly once in both files.');
    const col=header.indexOf(key), counts=new Map();
    for(const [i,row] of rows.entries()){
      if(row.length!==header.length || !row[col].trim()) throw Error('Invalid or missing ID at record '+(i+2));
      if(!counts.has(row[col])) counts.set(row[col],[]);
      counts.get(row[col]).push(i+2);
    }
    return counts;
  }
  const a=index(original),b=index(edited);
  const duplicates=m=>[...m].filter(([,rows])=>rows.length>1).map(([id])=>id);
  const originalDuplicates=duplicates(a),duplicate=duplicates(b),missing=[...a.keys()].filter(id=>!b.has(id)),added=[...b.keys()].filter(id=>!a.has(id));
  return {safe:![originalDuplicates,duplicate,missing,added].some(x=>x.length),originalDuplicates,duplicate,missing,added,a,b};
}
const api={title:'Roster Check',compare,csv};
if(typeof module!=='undefined') module.exports=api;
