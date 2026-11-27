(function(root){
function prefix(t){const p=Array(t.length).fill(0);for(let i=1,j=0;i<t.length;i++){while(j&&t[i]!==t[j])j=p[j-1];if(t[i]===t[j])j++;p[i]=j}return p}
function search(s,t,method='kmp',emit=()=>{}){if(!t.length)return [];const out=[];let comparisons=0;const eq=(i,j)=>{comparisons++;const ok=s[i]===t[j];emit({i,j,ok,comparisons});return ok};if(method==='naive'){for(let i=0;i<=s.length-t.length;i++){let j=0;while(j<t.length&&eq(i+j,j))j++;if(j===t.length)out.push(i)}}else{const p=prefix(t);for(let i=0,j=0;i<s.length;i++){while(true){if(eq(i,j)){j++;break}if(!j)break;j=p[j-1]}if(j===t.length){out.push(i-j+1);j=p[j-1]}}}return out}
function shift(s,t){if(s.length!==t.length)return -1;if(!s.length)return 0;let best=Infinity;for(const i of search(s+s,t))if(i<s.length)best=Math.min(best,(s.length-i)%s.length);return best===Infinity?-1:best}
root.StringLab={prefix,search,shift};if(typeof module!=='undefined')module.exports=root.StringLab;
})(globalThis);
