import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,copyFileSync,writeFileSync,readFileSync,existsSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
test('Echo publishes attributed escaped articles and excludes drafts',()=>{
 const dir=mkdtempSync(join(tmpdir(),'echo-test-'));
 try {
 mkdirSync(join(dir,'scripts'));mkdirSync(join(dir,'content/echo'),{recursive:true});
 copyFileSync(new URL('../scripts/build-echo.mjs',import.meta.url),join(dir,'scripts/build-echo.mjs'));
 mkdirSync(join(dir,'public/resonance'),{recursive:true});
 copyFileSync(new URL('../public/resonance/index.html',import.meta.url),join(dir,'public/resonance/index.html'));
 const article={slug:'accountability',status:'published',title:'Accountability <script>',summary:'Human & AI',author:'Suzan',date:'2026-12-08',sections:[{heading:'Control',paragraphs:['<script>alert(1)</script>'],bullets:['One & two']}]};
 writeFileSync(join(dir,'content/echo/entries.json'),JSON.stringify([article,{...article,slug:'private',status:'draft',title:'Private draft'}]));
 execFileSync(process.execPath,[join(dir,'scripts/build-echo.mjs'),join(dir,'public'),'CISO Open Mic']);
 const html=readFileSync(join(dir,'public/echo/accountability/index.html'),'utf8');
 assert.ok(html.includes('product-concepts.css'));assert.ok(html.includes('cxo-footer'));assert.ok(html.includes('class="header wrap"'));assert.ok(html.includes('By Suzan'));assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>'));assert.ok(html.includes('CISO Open Mic'));
 assert.ok(!existsSync(join(dir,'public/echo/private')));assert.ok(!readFileSync(join(dir,'public/echo/index.html'),'utf8').includes('Private draft'));
 article.slug='../escape';writeFileSync(join(dir,'content/echo/entries.json'),JSON.stringify([article]));
 assert.throws(()=>execFileSync(process.execPath,[join(dir,'scripts/build-echo.mjs'),join(dir,'public')],{stdio:'pipe'}));
 }finally{rmSync(dir,{recursive:true,force:true});}
});
