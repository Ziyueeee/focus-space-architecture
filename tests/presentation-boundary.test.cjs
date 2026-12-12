const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const md=require('../principles-markdown.js'),root=path.join(__dirname,'..');
test('colleague presentation is an intact versioned snapshot independent of Agent prose',()=>{
 const snapshot=JSON.parse(fs.readFileSync(path.join(root,'presentation.json'),'utf8'));
 assert.equal(snapshot.sourceContentVersion,'v014');
 assert.equal(crypto.createHash('sha256').update(snapshot.markdown).digest('hex'),snapshot.sourceSha256);
 const groups=md.parse(snapshot.markdown);
 assert.deepEqual(['generation','active','persistent','chat'].map(k=>groups[k].principles.length),[9,13,8,11]);
 assert.equal(groups.active.groups[0].principles.length,6);
 assert.ok(!snapshot.markdown.includes('## A · 适用范围与规则优先级'));
});
test('Agent contract includes boundaries, decision flow, region rules and examples with explicit current Agent anatomy requirements',()=>{
 const text=fs.readFileSync(path.join(root,'PRINCIPLES.md'),'utf8');
 for(const title of ['## A · 适用范围与规则优先级','## B · 共享概念与状态语义','## C · 每次交互的决策流程','## D · 分区域规则','## E · 正反例与验收','## F · 维护与展示边界'])assert.ok(text.includes(title),title);
 assert.equal((text.match(/^### E[1-7]\. /gm)||[]).length,7);
 assert.ok(text.includes('已获有效授权不重复确认'));
 assert.ok(text.includes('不自动改变网页讲解'));
 assert.ok(text.includes('每个 Active UI 提供 2–4 个有意义的 CTA。'));
 assert.ok(text.includes('**1. Context — Required**'));
 assert.ok(text.includes('**2. GenUI — Optional**'));
 assert.ok(text.includes('**3. Actions — Required**'));
 assert.ok(text.includes('Context Description · At-a-glance Clarity'));
 assert.ok(text.includes('不要求用户依赖历史 Chat 或其他页面才能理解当前内容。'));
 assert.ok(!text.includes('可以少于两个'));
 assert.ok(!text.includes('通知与结果可以纯展示'));
 assert.ok(text.includes('仍有呈现价值时触发 Active UI'));
 assert.ok(text.includes('默认在同一 Focus 的连续主 Chat 中接续'));
});
