// node --test tests/report-comparison.test.cjs
// Uses the published viewer and fictional examples only.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname,'../docs/compare-reports.html'),'utf8');
const src = html.split('<script>')[1].split('</script>')[0];
const {parseReport,decodeReport,compareReports,attention,exampleA,exampleB} =
 new Function(src.split('const decisions=')[0]+'\nreturn {parseReport,decodeReport,compareReports,attention,exampleA,exampleB}')();
const parse = obj=>parseReport(JSON.stringify(obj));
const file = (...findings)=>({same_cutoff:true,findings});
const [skip,alias,wrong,clean,aliasOk]=exampleA.findings;
const flags = (x,y)=>compareReports(parse(x),parse(y)).map(r=>r.flag);

test('script is self-contained and renders supplied text without markup',()=>{
 new Function(src);
 assert.match(html,/default-src 'none'/);
 assert.doesNotMatch(src,/innerHTML|outerHTML|insertAdjacentHTML|document\.write|XMLHttpRequest|fetch\(|WebSocket|localStorage|sessionStorage|sendBeacon/);
 assert.doesNotMatch(html,/<script[^>]+src=|<iframe/);
});
test('a missing row and a changed expectation are not repairs',()=>{
 const items=compareReports(parse(exampleA),parse(exampleB));
 assert.deepEqual(items.map(r=>r.flag),['missing','regressed','basis','improved','steady']);
 assert.equal(items.filter(attention).length,3);
 assert.equal(items[0].row.item,'F11');
 assert.equal(items[2].a.expected,33);
 assert.equal(items[2].b.expected,32);
});
test('pairing by exact keys is independent of file order',()=>{
 const shuffled = file(...exampleB.findings.slice().reverse());
 assert.deepEqual(flags(exampleA,exampleB),flags(file(...exampleA.findings.slice().reverse()),shuffled));
 assert.deepEqual(flags(file(alias),file({...alias,mailbox:'m07'})),['missing','added']);
 assert.deepEqual(flags(file(alias),file({...alias,item:'a02'})),['missing','added']);
 assert.deepEqual(flags(file(alias),file({...clean,mailbox:alias.mailbox,item:alias.item})),['missing','added']);
 assert.deepEqual(flags(file({...alias,item:'a/b',mailbox:'c'}),file({...alias,mailbox:'c/a',item:'b'})),['missing','added']);
});
test('matches entering scope and prior matches leaving scope require review',()=>{
 assert.deepEqual(flags(file(clean),file(aliasOk)),['missing','added']);
 assert.deepEqual(flags(file(clean),file({...clean,expected:18,observed:18})),['basis']);
 assert.deepEqual(flags(file(aliasOk),file({...aliasOk,expected:'X',observed:'X'})),['basis']);
 assert.deepEqual(flags(file(skip),file({...skip,status:'matched',skipped_items:0})),['improved']);
});
test('unverified is distinct from zero and from a confirmed absent alias',()=>{
 const unverified={...clean,status:'unverified',observed:null};
 const absent={...alias,observed:'MISSING_ALIAS'};
 assert.deepEqual(flags(file(clean),file(unverified)),['regressed']);
 assert.deepEqual(flags(file(absent),file({...alias,status:'unverified',observed:null})),['open']);
 assert.deepEqual(flags(file({...clean,status:'unverified'}),file(clean)),['improved']);
 assert.equal(parse(file({...clean,expected:0,observed:0})).findings[0].observed,0);
 assert.deepEqual(flags(file({...skip,skipped_items:null}),file(skip)),['open']);
});
test('a false cutoff is only compatible with unverified rows',()=>{
 const stale={same_cutoff:false,findings:[{...clean,status:'unverified'}]};
 assert.deepEqual(flags(file(clean),stale),['regressed']);
 assert.throws(()=>parse({...exampleB,same_cutoff:false}));
});
test('reject input batches, empty sets, nested extras, oversized and malformed values',()=>{
 for(const v of [null,[],{},file(),{checks:[clean]},{...file(clean),unknown:{}},{...file(clean),same_cutoff:1},
   file(null),file({}),file({...clean,kind:'user'}),file({...clean,extra:true}),file({...clean,skipped_items:undefined}),
   file({...alias,skipped_items:0}),file({...clean,status:'clean'}),file({...clean,mailbox:'  '}),file({...clean,item:'F01 '}),
   file({...clean,item:'F\u200b1'}),file({...clean,item:'\u202e'}),file({...alias,observed:'\t'}),
   file({...alias,expected:'MISSING_ALIAS'}),file({...alias,observed:102}),file({...alias,observed:'S'.repeat(101)})]){
    assert.throws(()=>parse(v));
 }
 assert.throws(()=>parseReport('{"findings":'));
 assert.throws(()=>parseReport('['.repeat(30)+']'.repeat(30)));
 assert.throws(()=>parseReport(' '.repeat(3*1024*1024+1)));
 assert.throws(()=>parse(file(...new Array(5001).fill(clean))));
});
test('escaped duplicate fields and duplicate item keys are rejected',()=>{
 const s=JSON.stringify(file(clean));
 assert.throws(()=>parseReport(s.replace('"status":','"st\\u0061tus":"matched","status":')),/twice/);
 assert.throws(()=>parseReport(s.replace('"findings":','"findings":[],"findings":')),/twice/);
 assert.throws(()=>parse(file(clean,clean)),/repeat/);
 const other={...clean,item:'q" : {1e4} [\\\\]'};
 assert.deepEqual(parse(file(other,aliasOk)).findings[0],other);
});
test('do not silently round or coerce a count',()=>{
 for(const value of [false,1.3,-1,'1',2**53]){
   assert.throws(()=>parse(file({...clean,observed:value,status:'unverified'})));
 }
 for(const literal of ['20.00000000000000001','2e1','-0','1e500']){
  assert.throws(()=>parseReport(JSON.stringify(file(clean)).replace('"observed":20','"observed":'+literal)));
 }
});
test('inconsistent saved claims cause an error instead of a positive summary',()=>{
 for(const r of [
  {...clean,skipped_items:1},{...clean,skipped_items:null},{...clean,observed:19},
  {...clean,status:'exception'},{...wrong,status:'review skips'},{...wrong,observed:null},
  {...alias,status:'review skips'},{...alias,status:'matched'},{...aliasOk,observed:null},
  {...clean,status:'review skips'}])assert.throws(()=>parse(file(r)));
});
test('UTF-8, UTF-16 and byte order marks are understood and malformed text is refused',()=>{
 const s=JSON.stringify(file({...alias,item:'分组 ☀'}));
 for(const bytes of [Buffer.from(s),Buffer.from('\ufeff'+s),Buffer.from('\ufeff'+s,'utf16le'),Buffer.from('\ufeff'+s,'utf16le').swap16()]){
  assert.deepEqual(parseReport(decodeReport(bytes)),JSON.parse(s));
 }
 assert.throws(()=>decodeReport(Uint8Array.from([0xef,0xff])));
 assert.throws(()=>decodeReport(new Uint8Array(3*1024*1024+1)));
});
test('maximum size reporting keeps nonoverlapping scopes distinct',()=>{
 const list=m=>parse(file(...Array.from({length:5000},(_,i)=>({...clean,mailbox:m,item:'F'+i}))));
 const rows=compareReports(list('M'),list('N'));
 assert.equal(rows.length,10000);
 assert.equal(rows.filter(attention).length,10000);
});
