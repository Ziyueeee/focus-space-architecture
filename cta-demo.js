(function(){
'use strict';
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(id,label,variant='secondary')=>`<ui-button pending-announcement="正在更新"><button type="button" class="cta-button" data-cta="${id}" data-variant="${variant}">${label}</button></ui-button>`;
let host,session,returnTo;
function init(options){
 host=options;
 const dialog=document.querySelector('#cta-chat');
 const sync=event=>{const open=event.detail.value;dialog.dataset.dsState=open?'open':'closed';document.querySelector('.app-viewport').inert=open;if(!open)queueMicrotask(()=>returnTo?.focus());};
 dialog.addEventListener('openchange',sync);dialog.addEventListener('openchangecomplete',sync);
 const bind=()=>document.querySelectorAll('ui-button:has([data-cta])').forEach(el=>{
  if(el.dataset.bound)return;el.dataset.bound='true';
  el.addEventListener('action',event=>{const task=run(el.querySelector('button').dataset.cta,el).catch(()=>{host.notice('操作未完成，请重试。');document.querySelector('#announcer').textContent='操作未完成，请重试。';});event.detail.waitUntil(task);});
 });
 new MutationObserver(bind).observe(document.querySelector('.workspace'),{childList:true,subtree:true});bind();
 window.FocusCTA={run:id=>run(id),snapshot:()=>host.store.snapshot()};
}
function render(schematic,model){
 if(schematic)return `<div class="cta-actions schematic">${button('rules','Primary Action','solid')}${button('rules','Secondary Action')}${button('rules','暂不处理','ghost')}</div>`;
 return `<div class="cta-actions">${button('direct',model.id==='proposal'?'试播已完成':'尺寸已复核','solid')}${button('collaborate',model.id==='proposal'?'一起安排试播':'一起核对尺寸')}${button('defer','1 小时后提醒','ghost')}${button('dismiss','关闭提醒','ghost')}</div>`;
}
function save(){host.store.saveCollaboration(session);}
function renderSession(){
 const id=host.store.snapshot().id,proposal=id==='proposal';
 document.querySelector('#cta-intent').textContent=session.intent;
 document.querySelector('#cta-context').textContent=session.context;
 const result=session.work?.status==='succeeded'?`<section class="cta-artifact"><strong>${proposal?'试播清单':'尺寸复核清单'}</strong><ul>${(proposal?['检查短片画面与声音','确认片尾衔接','在实际设备完成试播']:['测量安装空间净尺寸','核对橱柜与插座位置','确认门板开启与通道空间']).map(t=>`<li>${t}</li>`).join('')}</ul></section>`:'';
 document.querySelector('#cta-response').innerHTML=`<p>我们可以先整理${proposal?'试播步骤':'尺寸复核要点'}。确认完成后，再更新事项。</p>${result}<p class="cta-work-status" role="status">${session.work?.status==='running'?'正在生成清单…':session.work?.status==='succeeded'?'清单已保存到当前 Focus（模拟）':'等待你选择下一步'}</p><div class="cta-chat-actions">${button('generate',session.work?.status==='succeeded'?'重新生成清单':'生成检查清单','secondary')}${button('complete',proposal?'确认试播完成':'确认尺寸已复核','solid')}</div>`;
}
function openChat(trigger){
 returnTo=trigger?.querySelector('button')||document.querySelector('.chat');
 const m=host.store.snapshot(),proposal=m.id==='proposal';
 session=m.memory.state.ctaSession||{intent:proposal?'一起安排求婚短片的试播':'一起核对厨房橱柜尺寸',context:proposal?`电影：${m.memory.context.movie.value}；日期：${m.memory.context.date.value}；试播尚未完成。`:'厨房橱柜尺寸待复核，尚未确认完成。',sourceObject:proposal?'playbackReady':'kitchenReviewPending',work:null};
 save();renderSession();document.querySelector('.app-viewport').inert=true;document.querySelector('#cta-chat').open=true;
}
async function run(id,trigger){
 if(id==='toggle-genui'){host.toggleGenUI();return;}
 if(id==='anatomy-details'){host.toggleAnatomyDetails();return;}
 if(id==='rules'){host.select('active');document.querySelector('#definition-cta')?.scrollIntoView({block:'nearest'});return;}
 const oldId=host.store.snapshot().id;
 if(id==='collaborate'){openChat(trigger);return;}
 if(id==='generate'){
  if(session.work?.status==='running')return;
  const current=session;current.work={status:'running'};save();renderSession();
  await new Promise(resolve=>setTimeout(resolve,650));
  current.work={status:'succeeded',kind:'checklist',focusId:oldId};host.store.saveCollaboration(current,oldId);
  if(host.store.snapshot().id!==oldId)return;
  session=current;
  if(document.querySelector('#cta-chat').open)renderSession();return;
 }
 if(id==='direct'||id==='complete'){
  const native=trigger?.querySelector('button');if(native)native.textContent='正在更新…';
  await new Promise(resolve=>setTimeout(resolve,250));
  if(host.store.snapshot().id!==oldId)return;
  host.store.resolveAttention();host.notice('已完成，Focus Memory 与详情同步；Active UI 回到 Quiet。');
  if(id==='complete'){document.querySelector('#cta-chat').open=false;document.querySelector('.app-viewport').inert=false;}
 }else if(id==='defer'||id==='dismiss'){
  host.store.manageAttention(id);host.notice(id==='dismiss'?'已关闭当前提醒，事项仍保留在 Persistent UI。':'已暂缓 1 小时，届时将重新评估；事项状态未改变。');
 }else return;
 host.refresh();document.querySelector('.chat')?.focus();
}
window.FocusCTADemo={init,render};
})();
