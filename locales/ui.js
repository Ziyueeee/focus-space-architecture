/* Presentation-only localization. Never rewrite Focus Memory or Schema. */
(function(root){
'use strict';
const labels={
'Focus Space · 结构与生成原则':'Focus Space · Architecture and Generation Principles',
'Focus Space 总览':'Focus Space overview','原则文档':'Principles','内容来源':'About this demo',
'区域设计原则':'Design principles','返回总览':'Back to overview','← 总览':'← Overview','正在读取原则…':'Loading principles…',
'原则暂时无法显示':'Principles could not be loaded','请稍后重新读取。':'Please try loading them again.','重新读取':'Retry',
'Focus Space 可交互线框':'Interactive Focus Space wireframe','线框内容':'Preview mode','线框':'Wireframe','示例':'Examples',
'选择 Focus 案例':'Choose a Focus example','求婚':'Proposal','装修':'Renovation','情境演示':'Scenario demonstration','触发演示事件':'Choose a scenario',
'首次生成':'Initial generation','Context 更新':'Context update','需要关注':'Needs attention','已处理':'Resolved','Chat 更新':'Chat update',
'隐藏 GenUI':'Hide GenUI','显示 GenUI':'Show GenUI','必需':'Required','可选':'Optional','必需 · 2–4 CTA':'Required · 2–4 CTAs',
'当前情况 · 为何关注 · 下一步':'Situation · Relevance · Next step','辅助理解、判断与操作':'Support understanding, judgment and action',
'提供明确的下一步':'Offer clear next steps','当前情况':'Situation','为何关注':'Relevance','下一步':'Next step',
'用 1–2 句话，让现状与可采取的行动一眼清楚。':'Make the situation and next action clear in 1–2 sentences.',
'查看完整定义':'Read full definition','收起完整定义':'Hide full definition','核心规则':'Core rules','核心原则：':'Core principle: ',
'复制原则':'Copy principles','复制本组原则':'Copy all principles in this section','已复制':'Copied','复制失败，请重试':'Copy failed. Try again.',
'信息与操作空间':'Information and actions','查看 Persistent UI 定义':'View Persistent UI principles','Facts GenUI：查看 Persistent UI 定义':'Facts GenUI: view Persistent UI principles',
'返回 Focus Space 总览':'Return to Focus Space overview','Active UI：查看当下关注原则':'Active UI: view spotlight principles',
'Persistent UI：查看持久工作空间原则':'Persistent UI: view workspace principles','Chat：查看对话与操作原则':'Chat: view interaction principles',
'关闭协作':'Close collaboration','本地模拟协作':'Local demonstration','重置当前案例的演示数据和 Schema':'Reset this example’s data and Schema','↺ 重置案例':'↺ Reset example','关闭':'Close',
'顶部「原则文档」是面向 Agent 的完整规范；当前界面保留给同事看的讲解内容。Facts GenUI 归属于 Persistent UI。':'The Principles link opens the full Agent contract. This interface presents an explanation for colleagues. Facts GenUI belongs within Persistent UI.',
'2026-12-14 · 右上角新增中英切换，原则、线框、示例与复制内容支持双语。':'2026-12-14 · Added Chinese/English switching for principles, wireframes, examples and copied content.',
'求婚与家里装修均为模拟案例；装修户型为可交互的 3D 示意模型，非真实住宅测量数据。数据保存在当前浏览器，共享 Memory 驱动各视图；首次生成使用可检查的 Few-shot 数据，没有连接真实 AI 或外部服务。':'The proposal and home renovation are demonstration cases. The interactive 3D floor plan is illustrative, not a measured home. Data stays in this browser, with shared Memory driving all views. Initial generation uses inspectable Few-shot data; no live AI or external services are connected.',
'Quiet 占位仅用于讲解 Active UI 的位置。':'The Quiet placeholder only illustrates where Active UI appears.',
'保存的状态无法读取。请点「重置案例」显式重新生成。':'Saved state could not be read. Select “Reset example” to regenerate explicitly.','需要显式重置':'Reset required',
'平安夜求婚':'Christmas Eve proposal','家里装修':'Home renovation',
'12 月 24 日，和她及朋友看《真爱至上》，片尾播放求婚视频。':'Watch Love Actually with her and friends on December 24, then play a proposal video after the credits.',
'完成新家的装修，随时了解各个房间的施工进度与待处理事项。':'Renovate our new home and keep track of each room’s progress and pending decisions.',
'准备信息待补充':'Preparation details needed','电影夜准备就绪':'Ready for movie night','准备推进中':'Preparations in progress',
'12 月 24 日':'December 24','真爱至上':'Love Actually','《真爱至上》':'Love Actually',
'项准备就绪':'items ready','已确定':'Confirmed','全部已确认':'All confirmed','已完成':'Complete','待完成':'Pending','未知':'Unknown',
'关键事实 · 状态 · 进展':'Key facts · State · Progress','时间安排':'Schedule','时间线组件':'Timeline component','求婚短片':'Proposal video','准备事项':'Preparations','可操作组件':'Interactive component',
'短片初稿':'Video draft','片尾试播':'Playback check','地点':'Venue','视频素材':'Video materials','新增组件':'New component','用户已确认':'Confirmed by user',
'施工记录':'Construction log','暂无施工更新':'No construction updates yet','继续讨论求婚安排…':'Discuss the proposal…','继续讨论装修进度…':'Discuss renovation progress…',
'安排一次短片试播？':'Ready to plan a playback check?','厨房橱柜尺寸需要复核':'Kitchen cabinet dimensions need checking',
'整体进度':'Overall progress','待补充':'Details needed','进度待确认':'Progress unconfirmed','待确认':'Unconfirmed','未开始':'Not started','施工中':'In progress',
'客厅':'Living room','厨房':'Kitchen','主卧':'Main bedroom','次卧':'Bedroom','卫生间':'Bathroom','装修户型与房间进度':'Floor plan and room progress','可点击的家装 3D 户型模型':'Interactive 3D home renovation model',
'进度减少 10%':'Decrease progress by 10%','进度增加 10%':'Increase progress by 10%',
'暂不处理':'Not now','试播已完成':'Playback checked','尺寸已复核':'Dimensions checked','一起安排试播':'Plan playback together','一起核对尺寸':'Check dimensions together','1 小时后提醒':'Remind in 1 hour','关闭提醒':'Dismiss',
'正在更新':'Updating','正在更新…':'Updating…','操作未完成，请重试。':'The action could not be completed. Try again.',
'试播清单':'Playback checklist','尺寸复核清单':'Dimension checklist','检查短片画面与声音':'Check video and audio','确认片尾衔接':'Check the transition after the credits','在实际设备完成试播':'Test playback on the actual device',
'测量安装空间净尺寸':'Measure the available installation space','核对橱柜与插座位置':'Check cabinet and outlet positions','确认门板开启与通道空间':'Check door clearance and passage space',
'我们可以先整理试播步骤。确认完成后，再更新事项。':'Let’s outline the playback steps first, then update the task once you confirm it is complete.',
'我们可以先整理尺寸复核要点。确认完成后，再更新事项。':'Let’s outline the dimension checks first, then update the task once you confirm it is complete.',
'正在生成清单…':'Generating the checklist…','清单已保存到当前 Focus（模拟）':'Checklist saved to this Focus (demonstration)','等待你选择下一步':'Choose what to do next','重新生成清单':'Regenerate checklist','生成检查清单':'Generate checklist','确认试播完成':'Confirm playback checked','确认尺寸已复核':'Confirm dimensions checked',
'一起安排求婚短片的试播':'Plan a playback check for the proposal video','一起核对厨房橱柜尺寸':'Check the kitchen cabinet dimensions together','厨房橱柜尺寸待复核，尚未确认完成。':'The kitchen cabinet dimensions still need checking; completion has not been confirmed.',
'已完成，Focus Memory 与详情同步；Active UI 回到 Quiet。':'Done. Focus Memory and details are synchronized; Active UI is Quiet.',
'已关闭当前提醒，事项仍保留在 Persistent UI。':'Reminder dismissed. The matter remains in Persistent UI.',
'已暂缓 1 小时，届时将重新评估；事项状态未改变。':'Deferred for 1 hour, then re-evaluated. The underlying task is unchanged.',
'已重新生成当前案例。':'This example has been regenerated.',
'模拟 Chat：「短片初稿完成了。」概览与准备事项已同步。':'Chat update: “The video draft is ready.” Overview and preparations are synchronized.',
'模拟 Context：短片初稿完成，概览与准备事项已同步。':'Context update: the video draft is ready. Overview and preparations are synchronized.',
'模拟 Chat：「客厅进度到 80% 了。」户型与房间详情已同步。':'Chat update: “The living room is at 80%.” Floor plan and room details are synchronized.',
'模拟施工更新：客厅进度达到 80%，整体进度与房间详情已同步。':'Construction update: the living room is at 80%. Overall progress and room details are synchronized.',
'模拟临近电影夜：Active UI 提醒安排试播。':'Movie night is approaching: Active UI suggests arranging a playback check.',
'模拟橱柜安装前：Active UI 提醒复核厨房尺寸。':'Before cabinet installation: Active UI highlights the kitchen dimension check.',
'已记录处理结果，Active UI 回到 Quiet。':'Resolution saved. Active UI is Quiet.',
'直接操作已同步到 Memory、Overview 和详情。':'The change is synchronized across Memory, overview and details.',
'已显示 Focus Space 总览':'Focus Space overview shown'
};
const rooms={'客厅':'Living room','厨房':'Kitchen','主卧':'Main bedroom','次卧':'Bedroom','卫生间':'Bathroom'};
function english(source){
 if(Object.hasOwn(labels,source))return labels[source];
 const rules=[
 [/^核心原则：(.+)$/,(_,value)=>`Core principle: ${value}`],
 [/^(已完成|待完成|未知) ([✓○])$/,(_,status,mark)=>`${labels[status]} ${mark}`],
 [/^(\d+) 项准备就绪$/,(_,n)=>`${n} items ready`],
 [/^(\d+) \/ (\d+) 项准备就绪$/,(_,n,total)=>`${n} / ${total} items ready`],
 [/^(\d+) 项待完成$/,(_,n)=>`${n} pending`],[/^(\d+) 项未知$/,(_,n)=>`${n} unknown`],
 [/^(\d+) 项待完成 · (\d+) 项未知$/,(_,n,u)=>`${n} pending · ${u} unknown`],
 [/^(\d+) \/ (\d+) 个房间完成$/,(_,n,total)=>`${n} / ${total} rooms complete`],
 [/^12 月 24 日 · 已确定$/,()=> 'December 24 · Confirmed'],
 [/^求婚短片 · (初稿完成|进度未知)$/,(_,status)=>`Proposal video · ${status==='初稿完成'?'Draft ready':'Progress unknown'}`],
 [/^切换(短片初稿|片尾试播)完成状态$/,(_,field)=>`Toggle ${field==='短片初稿'?'video draft':'playback check'} completion`],
 [/^Memory r(\d+) · Schema v(\d+) · 仅当前会话$/,(_,r,v)=>`Memory r${r} · Schema v${v} · Session only`],
 [/^电影：(.+)；日期：(.+)；试播尚未完成。$/,(_,movie,date)=>`Movie: ${english(movie)}; date: ${english(date)}; playback has not been checked.`],
 [/^已显示 (.+) 的原则$/,(_,name)=>`${name} principles shown`],
 [/^(客厅|厨房|主卧|次卧|卫生间)装修进度(已更新为 |更新为 | )?(\d+%|待确认)$/,(_,room,verb,value)=>`${rooms[room]} ${verb?.includes('更新')?'progress updated to':'progress'} ${english(value)}`],
 [/^(客厅|厨房|主卧|次卧|卫生间)，(进度待确认|装修进度 \d+%)，点击查看$/,(_,room,status)=>`${rooms[room]}, ${status==='进度待确认'?'progress unconfirmed':status.replace('装修进度 ','progress ')}, select for details`],
 [/^(客厅|厨房|主卧|次卧|卫生间) · (待确认|\d+%)$/,(_,room,v)=>`${rooms[room]} · ${english(v)}`],
 [/^调整(客厅|厨房|主卧|次卧|卫生间)装修进度$/,(_,room)=>`Adjust ${rooms[room].toLowerCase()} progress`],
 [/^(客厅|厨房|主卧|次卧|卫生间)进度(减少|增加) 10%$/,(_,room,op)=>`${op==='减少'?'Decrease':'Increase'} ${rooms[room].toLowerCase()} progress by 10%`],
 [/^(客厅|厨房|主卧|次卧|卫生间)当前进度$/,(_,room)=>`${rooms[room]} current progress`],
 [/^(客厅|厨房|主卧|次卧|卫生间)装修进度$/,(_,room)=>`${rooms[room]} renovation progress`],
 [/^厨房橱柜尺寸已复核$/,()=> 'Kitchen cabinet dimensions checked']
 ];
 for(const [pattern,replace] of rules)if(pattern.test(source))return source.replace(pattern,replace);
 return source;
}
let locale='zh';try{const requested=new URL(location.href).searchParams.get('lang');locale=requested==='en'?'en':requested==='zh'?'zh':localStorage.getItem('focus-architecture-language')==='en'?'en':'zh';}catch{}
const sources=new WeakMap();
function translateValue(node,key,current){
 const record=sources.get(node)||{},prior=record[key];
 const source=prior&&current===prior.output?prior.source:current;
 const trimmed=source.trim(),translated=locale==='en'?english(trimmed):trimmed;
 const output=source.replace(trimmed,()=>translated);
 record[key]={source,output};sources.set(node,record);return output;
}
function apply(rootNode=document.body){
 const visit=node=>{
  if(node.nodeType===3){const text=translateValue(node,'text',node.nodeValue);if(text!==node.nodeValue)node.nodeValue=text;return;}
  if(node.nodeType!==1)return;
  if(/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(node.tagName)||node.closest('[data-no-translate]'))return;
  for(const key of ['aria-label','title','aria-valuetext','pending-announcement'])if(node.hasAttribute(key)){
   const before=node.getAttribute(key),after=translateValue(node,key,before);if(before!==after)node.setAttribute(key,after);
  }
  for(const child of node.childNodes)visit(child);
 };
 visit(rootNode);
}
function setLocale(next){
 locale=next==='en'?'en':'zh';document.documentElement.lang=locale==='en'?'en':'zh-CN';
 document.title=locale==='en'?labels['Focus Space · 结构与生成原则']:'Focus Space · 结构与生成原则';
 try{localStorage.setItem('focus-architecture-language',locale);}catch{}
 const button=document.querySelector('#language-button');
 if(button){button.setAttribute('aria-label',locale==='en'?'切换为中文':'Switch to English');button.title=locale==='en'?'切换为中文':'Switch to English';button.querySelector('[lang=zh-CN]').classList.toggle('current',locale==='zh');button.querySelector('[lang=en]').classList.toggle('current',locale==='en');}
 apply();
 root.FocusI18n?.onChange?.();
}
setLocale(locale);
new MutationObserver(records=>{for(const record of records){if(record.type==='childList')for(const node of record.addedNodes)apply(node);else if(record.type==='characterData')apply(record.target);else if(record.type==='attributes')apply(record.target);}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','aria-valuetext','pending-announcement']});
root.FocusI18n={get locale(){return locale;},setLocale,apply,text:source=>locale==='en'?english(source):source};
})(globalThis);
