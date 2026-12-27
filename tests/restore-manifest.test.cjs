'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','docs','restore-manifest.html'),'utf8');
const {readList,compare,decode,LIMIT,MAX_BYTES}=vm.runInNewContext(
  html.split('<script id="compare-code">')[1].split('</script>')[0]+'\n;({readList,compare,decode,LIMIT,MAX_BYTES})',
  {TextDecoder});
const parse=rows=>readList(JSON.stringify(rows));
const check=(a,b,scope=false)=>compare(parse(a),parse(b),scope);
const sample=JSON.parse(html.match(/^const fiction=(.+);$/m)[1]);
const file=(Path,Size=7,Hashes={})=>({Path,Size,Hashes,IsDir:false});
const only=(a,b,s)=>check(a,b,s).items[0].code;
test('fictional exhibit has matching counts, bytes and four distinct differences',()=>{
 const v=check(sample.s,sample.r,true);
 assert.equal(v.paths,8);assert.equal(v.source.rows,7);assert.equal(v.source.bytes,'600592');
 assert.deepEqual(v.source,v.restore);
 assert.deepEqual({...v.counts},{missing:1,extra:1,size:1,digest:1,match:3,weak:1,incomplete:0,unknown:0,ambiguous:0});
 const a=check(sample.s,sample.r,false);
 assert.equal(a.counts.incomplete,2);assert.equal(a.counts.size,1);
 assert.equal(a.counts.digest,1);
 assert.ok(!JSON.stringify(v).includes(sample.s[0].Hashes.sha256));
});
test('exact identity, duplicate evidence and one-based traceability',()=>{
 const v=check([file('one/a'),file('two/a'),file('one/a')],[file('two/a'),file('one/a')],true);
 assert.equal(v.items[0].code,'ambiguous'); assert.equal(v.items[0].path,'one/a');
 assert.equal(JSON.stringify(v.items[0].source),'[[1,7],[3,7]]');
 for(const p of ['__proto__','constructor','toString','a/b/🦆','x, y','a "quote"','toJSON']){
   assert.equal(only([file(p)],[file(p)]),'weak');
 }
 for(const [a,b] of [['a','A'],['é','e\u0301'],['b',' b'],['a/b','b'],['one/x','two/x']]){
   const x=check([file(a)],[file(b)],true);assert.equal(x.counts.extra,1);assert.equal(x.counts.missing,1);
 }
});
test('checksums, exact sizes and unknowns',()=>{
 const v='d'.repeat(64), t='a'.repeat(32);
 assert.equal(only([file('x',0,{sha256:v})],[file('x',0,{'SHA-256':v.toUpperCase()})]),'match');
 assert.equal(only([file('x',2,{md5:t,sha256:v})],[file('x',2,{MD5:t,sha256:'0'.repeat(64)})]),'digest');
 assert.equal(only([file('x',3,{md5:t})],[file('x',2,{MD5:t})]),'size');
 assert.equal(only([file('x',0,{md5:t})],[file('x',0,{SHA256:v})]),'weak');
 assert.equal(only([file('x',0,{md5:''})],[file('x',0,{MD5:''})]),'weak');
 assert.equal(only([file('x',0,{other:'a'})],[file('x',0,{other:'a'})]),'weak');
 assert.equal(only([file('x',-1,{md5:t})],[file('x',0,{md5:t})]),'unknown');
 assert.equal(only([file('x',-1,{md5:t})],[file('x',-1,{md5:'1'.repeat(32)})]),'digest');
 assert.equal(parse([file('a',1),file('b',-1)]).total,null);
 assert.equal(parse([file('a',Number.MAX_SAFE_INTEGER),file('b',2)]).total,'9007199254740993');
});
test('exhaustive single-path cross-product, including reversed input order',()=>{
 const states=[[]];
 for(const n of [0,1,-1])for(const hash of [{},{SHA256:'a'.repeat(64)},{sha256:'b'.repeat(64)},{MD5:'0'.repeat(32)}]){
   const x=file('x',n,hash);
   states.push([x],[x,x],[x,file('x',n+1)]);
 }
 let cases=0;
 for(const a of states)for(const b of states)for(const c of [false,true]){
   const v=check(a,b,c);cases++;
   assert.equal(v.paths,a.length||b.length?1:0);
   if(!v.paths)continue;
   const x=a[0],y=b[0];
   const hash=f=>Object.values(f.Hashes)[0];
   let expected;
   if(a.length>1||b.length>1)expected='ambiguous';
   else if(!x||!y)expected=!c?'incomplete':(x?'missing':'extra');
   else if(x.Size>=0 && y.Size>=0 && x.Size!==y.Size)expected='size';
   else if(hash(x)&&hash(y)&&hash(x).length===hash(y).length&&hash(x)!==hash(y))expected='digest';
   else if(x.Size<0||y.Size<0)expected='unknown';
   else if(hash(x)&&hash(x)===hash(y))expected='match';
   else expected='weak';
   assert.equal(v.items[0].code,expected);
 }
 assert.equal(cases,2738);
});
test('repeated JSON fields and lexical number rounding rejected',()=>{
 for(const tok of ['1.00000000000000001','0e-100','9007199254740993','-2','1e3','0.0','null','true','"12"']){
   assert.throws(()=>readList('[{"IsDir":false,"Path":"x","Size":'+tok+'}]'));
 }
 assert.throws(()=>readList('[{"IsDir":false,"Path":"x","\\u0050ath":"y","Size":1}]'),/twice/);
 assert.throws(()=>readList('[{"IsDir":false,"Path":"x","Size":1,"Hashes":{"md5":"","md5":""}}]'),/twice/);
 assert.throws(()=>parse([file('x',1,{SHA256:'',sha256:''})]));
 assert.throws(()=>readList('['.repeat(14)+']'.repeat(14)));
});
test('unsupported paths, directory rows, truncated inputs and invalid hex rejected',()=>{
 for(const p of ['', '.', '..','/root','X:/a','\\path','a\u0000b','a//b','z/\t','1/../2','a/','\u202exyz','\udfff','x'.repeat(4097)]){
   assert.throws(()=>parse([file(p)]));
 }
 for(const row of [{},null,'bad',{...file('dir'),IsDir:true},{...file('b'),IsBucket:true},{Size:1,Path:'q'},file('x',2,null),file('x',2,{MD5:'xx'}),file('x',2,{sha1:'x'.repeat(40)})]){
   assert.throws(()=>parse([row]));
 }
 assert.throws(()=>readList('[{"Path":"x"'));
 assert.throws(()=>readList('{}'));assert.equal(check([],[],true).paths,0);
});
test('files in UTF-8, UTF-16LE and UTF-16BE',()=>{
 const content=JSON.stringify([file('hôtel/🚲')]);
 const b=Buffer.from('\ufeff'+content,'utf16le');
 for(const bytes of [Buffer.from(content),Buffer.from('\ufeff'+content),b,Buffer.from(b).swap16()]){
   const input=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
   assert.equal(decode(input),content);
 }
 for(const bytes of [new Uint8Array([0xff]).buffer,new ArrayBuffer(0),new ArrayBuffer(MAX_BYTES+1)])assert.throws(()=>decode(bytes));
});
test('20,000 rows, different order and one unequal path size',()=>{
 const x=Array.from({length:LIMIT},(_,i)=>file('Folder/'+i+'.txt',i));
 const y=x.slice().reverse();y[41]=file(y[41].Path,45);
 const v=check(x,y,true);
 assert.equal(v.paths,LIMIT);assert.equal(v.counts.size,1);assert.equal(v.counts.weak,LIMIT-1);
 assert.equal(v.items[0].restore[0][0],42);assert.equal(v.items[0].source[0][0],LIMIT-41);
 assert.throws(()=>parse([...x,x[0]]));
});
test('rclone local names and aliases, including vendor checksums',()=>{
 const names=[
  ['md5','MD5',32],['sha1','SHA-1',40],['sha256','SHA-256',64],['sha512','SHA-512',128],
  ['crc32','CRC-32',8],['crc32c','CRC-32C',8],['blake3','BLAKE3',64],
  ['whirlpool','Whirlpool',128],['xxh3','XXH3',16],['xxh128','XXH128',32],
  ['dropbox','DropboxHash',64],['hidrive','HiDriveHash',40],
  ['mailru','MailruHash',40],['quickxor','QuickXorHash',40]
 ];
 for(const [name,alias,len] of names){
   const common={['something-else']:'skipped'};
   const a=file('x',1,{...common,[name]:'A'.repeat(len)});
   const b=file('x',1,{...common,[alias]:'a'.repeat(len)});
   const c=file('x',1,{...common,[alias]:'0'.repeat(len)});
   assert.equal(only([a],[b]),'match');assert.equal(only([a],[c]),'digest');
   assert.equal(only([a],[file('x',1,{[alias]:''})]),'weak');
   assert.throws(()=>parse([file('x',1,{[name]:'a'.repeat(len-1)})]));
   assert.throws(()=>parse([file('x',1,{...a.Hashes,...b.Hashes})]));
 }
});
