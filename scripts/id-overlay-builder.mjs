/* Source-shape preserving authoring helper; translated content is reviewed separately. */
export function build(src,config,vmap){
 const out={},check=(b,m)=>{if(!b)throw Error(m);},split=s=>s.split("|");
 const fields=(o,s,key)=>{const a=split(s),ks=Object.keys(o).filter(k=>k!=="opts");check(a.length===ks.length,key+" expected "+ks+" got "+a.length);return Object.fromEntries(Object.keys(o).map(k=>{if(k==="opts")return[k,o[k]];const v=a[ks.indexOf(k)];if(k==="lines"){const l=v.split("~");check(l.length===o[k].length,key+" lines");return[k,o[k].map((x,i)=>{const q=l[i].split("^"),keys=Object.keys(x);check(q.length===keys.length,key+" line");return Object.fromEntries(keys.map((z,j)=>[z,q[j]]));})];}return[k,Array.isArray(o[k])?v.split("~"):v];}));};
 function compare(a,b,p){if(Array.isArray(a)){check(Array.isArray(b)&&a.length===b.length,p+" array length "+a.length+" / "+b?.length);a.forEach((x,i)=>compare(x,b[i],p+"["+i+"]"));}else if(a&&typeof a==="object"){check(b&&typeof b==="object"&&Object.keys(a).sort().join("|")===Object.keys(b).sort().join("|"),p+" keys");for(const k of Object.keys(a))compare(a[k],b[k],p+"."+k);}else check(typeof a===typeof b&&(typeof b!=="string"||!a.trim()||b.trim()),p+" value");}
 for(const [n,u] of Object.entries(config)){const uid="a1-u"+n;out[n]={[`unit:${uid}`]:{title:u.title,grammarNote:u.note}};u.l.forEach((d,i)=>{const id=uid+"-"+(i===4?"test":"l"+(i+1)),k="lesson:"+id,s=src[k];check(s,k+" missing");
  const t={theme:d.theme,title:d.title,objectives:split(d.obj),theory:s.theory.map((b,j)=>fields(b,d.th[j],k+" theory "+j)),exercises:s.exercises.map((b,j)=>{const x=fields(b,d.ex[j],k+" exercise "+j);if(d.opts?.[j])x.opts=d.opts[j];return x;})};
  if(s.grammar){const [title,note,head,dict]=d.g;const g={title,note,table:{head:split(head),rows:s.grammar.table.rows.map(r=>r.map(c=>dict?.[c]??c))},examples:s.grammar.examples.map((b,j)=>fields(b,d.eg[j],k+" example "+j))};t.grammar=g;}
  if(s.vocab)t.vocab=vmap[id];if(s.dialogue)t.dialogue=split(d.dialogue);if(s.culture)t.culture={title:d.culture[0],text:d.culture[1]};compare(s,t,k);out[n][k]=t;
 });}
 return out;
}
