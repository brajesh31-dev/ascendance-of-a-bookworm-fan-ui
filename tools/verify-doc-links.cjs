'use strict';
// Verify local Markdown and illustration links in source or an offline package tree.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.resolve(__dirname,'..'));
const excluded=new Set(['.git','node_modules','dist','_site','.test-browsers']);
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
 const p=path.join(dir,e.name);
 return e.isDirectory()&&!excluded.has(e.name)?walk(p):e.isFile()&&p.endsWith('.md')?[p]:[];
})}
const docs=walk(root);let links=0;const broken=[];
function stripFences(text){let fence='';return text.split('\n').map(line=>{const marker=line.match(/^\s*(```|~~~)/)?.[1];if(marker&&(!fence||marker===fence)){fence=fence?'':marker;return ''}return fence?'':line}).join('\n')}
// Build a heading anchor identifier, not sanitized HTML. Skip inline tag
// syntax without reconstructing markup, then retain only allowed code points.
function slug(s){
 const chars=[...s.trim().toLowerCase()];
 let result='',tagDepth=0,quote='',inWhitespace=false;
 for(let i=0;i<chars.length;i++){
  const ch=chars[i];
  if(tagDepth){
   if(quote){if(ch===quote)quote='';continue}
   if(ch==='"'||ch==="'"){quote=ch;continue}
   if(ch==='<')tagDepth++;
   else if(ch==='>')tagDepth--;
   continue;
  }
  if(ch==='<'&&/[a-z!?\/]/.test(chars[i+1]||'')){
   if(chars.slice(i,i+4).join('')==='<!--'){
    // A comment may contain brackets. An unterminated one ends the heading.
    i+=4;
    while(i<chars.length&&chars.slice(i,i+3).join('')!=='-->')i++;
    i+=2;
   }else tagDepth=1;
   continue;
  }
  if(/\s/u.test(ch)){
   if(!inWhitespace)result+='-';
   inWhitespace=true;
  }else if(/[\p{L}\p{N}_-]/u.test(ch)){
   result+=ch;
   inWhitespace=false;
  }
 }
 return result;
}
// These regressions execute alongside every documentation verification gate.
for(const [heading,expected] of [
 ['  Getting started!  ','getting-started'],
 ['API: Café_2 / 東京','api-café_2-東京'],
 ['Spacing\t / \u00a0test','spacing-test'],
 ['A < B > C','a-b-c'],
 ['<em>Outer <strong>Inner</strong></em>','outer-inner'],
 ['A<span title="x > y < z">B</span>C','abc'],
 ['A<!-- > <script> -->B','ab'],
 ['A<scr<script>ipt>B','ab'],
 ['A<em','a'],
 ['A<span title="unterminated>B','a'],
 ['A<!-- unterminated > B','a']
]){
 const actual=slug(heading);
 assert.equal(actual,expected,'Heading anchor regression: '+heading);
 assert.match(actual,/^[\p{L}\p{N}_-]*$/u);
}
for(const file of docs){
 const text=stripFences(fs.readFileSync(file,'utf8'));
 const targets=[...text.matchAll(/!?\[[^\]\n]*\]\(([^)\n]+)\)/g)].map(m=>m[1].trim()).concat([...text.matchAll(/<(?:img|a)\b[^>]*\b(?:src|href)=["']([^"']+)["']/gi)].map(m=>m[1]));
 for(const target of targets){
  if(/^[a-z][a-z\d+.-]*:/i.test(target)||target.startsWith('//'))continue;
  links++;
  const [loc,anchor]=target.split('#');
  const dest=loc?path.resolve(path.dirname(file),decodeURIComponent(loc)):file;
  if((dest!==root&&!dest.startsWith(root+path.sep))||!fs.existsSync(dest)){broken.push(path.relative(root,file)+' -> '+target);continue}
  if(anchor&&dest.endsWith('.md')){
   const headings=[...stripFences(fs.readFileSync(dest,'utf8')).matchAll(/^#{1,6}\s+(.+)$/gm)].map(m=>slug(m[1]));
   if(!headings.includes(decodeURIComponent(anchor)))broken.push(path.relative(root,file)+' -> '+target+' (heading missing)');
  }
 }
}
assert.deepEqual(broken,[],'Broken local documentation destinations');
console.log(docs.length+' Markdown documents and '+links+' local links/anchors verified.');
