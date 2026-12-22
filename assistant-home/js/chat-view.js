// A local demo conversation. No prompt text goes into the URL.
window.createChatView = function(main,home,composer) {
  const chat=main.querySelector('.chat-view');
  const heading=chat.querySelector('h2');
  const log=chat.querySelector('.messages-inner');
  const follow=chat.querySelector('mai-composer');
  const back=chat.querySelector('.chat-back');
  const title=document.title;
  // A full reload starts a fresh demo without saving prompt text.
  if(location.hash==='#conversation')history.replaceState(null,'',location.pathname+location.search);
  let replyTimer, pending;
  const prompts={
    '创作文档':'这份文档主要写给谁看？我可以先整理一份提纲。',
    '分析数据':'你希望重点看哪些指标？可以把一小段数据贴在这里。',
    '制作 PPT':'这次演示面向哪些听众，预计讲多长时间？',
    '深度研究':'你想聚焦哪个时间范围或行业？',
    '定时任务':'希望在什么时候执行，需要重复吗？'
  };
  function appendTurn(text,mode) {
    clearTimeout(replyTimer);
    if(pending)pending.remove();
    const started=performance.now();
    const user=document.createElement('div');
    user.className='user-msg';
    user.textContent=text;
    const answer=document.createElement('div');
    answer.className='assistant-turn';
    answer.innerHTML='<div class="think-row"><img src="assets/moreai-face.png" width="36" height="36" alt=""><span class="think-name">MoreAI</span></div><span class="think-status">思考中…</span><p hidden></p>';
    log.append(user,answer);
    pending=answer;
    const scroll=chat.querySelector('.messages');
    scroll.scrollTop=scroll.scrollHeight;
    replyTimer=setTimeout(()=>{
      answer.querySelector('.think-status').textContent='已完成 · '+Math.round((performance.now()-started)/1000)+' 秒';
      answer.querySelector('p').hidden=false;
      answer.querySelector('p').textContent=mode ?
        prompts[mode] || '你希望得到什么形式的结果？可以告诉我使用场景、受众或篇幅要求。' :
        '已记录你的补充。当前为交互演示，未连接模型。';
      if(scroll.scrollHeight-scroll.scrollTop-scroll.clientHeight<120)scroll.scrollTop=scroll.scrollHeight;
      pending=null;
    },1800);
  }
  function resizeInput(){
    const field=follow.querySelector('textarea');
    if(!field)return;
    field.rows=1;
    field.style.height='auto';
    field.style.height=Math.min(88,field.scrollHeight)+'px';
  }
  follow.addEventListener('input',resizeInput);
  const labels={upload:'上传文件',kb:'知识库',template:'灵感社区',tools:'工具',expert:'专家',skill:'技能',connector:'连接器'};
  customElements.whenDefined('mai-composer').then(()=>follow.updateComplete).then(()=>{
    for(const item of follow.querySelectorAll('[data-plus]')){
      const text=item.querySelector('span');
      if(text && labels[item.dataset.plus])text.textContent=labels[item.dataset.plus];
    }
  });
  follow.addEventListener('plus-select',event=>{
    if(event.detail.key==='template')location.href='inspire/index.html';
  });
  follow.addEventListener('submit',event=>{
    const text=event.detail?.value?.trim();
    if(!text || chat.inert)return;
    appendTurn(text);
    follow.value='';
    follow.updateComplete.then(resizeInput);
    follow.querySelector('textarea').focus();
  });
  back.addEventListener('click',()=>history.back());
  document.addEventListener('click',event=>{
    if(main.hasAttribute('data-chat-open') && event.target.closest('.sidebar .nav-item.is-active'))history.back();
  });

  function prepare(detail) {
    history.pushState({assistantChat:true},'', '#conversation');
    main.setAttribute('data-chat-entering','');
    home.inert=true;
    chat.inert=true;
    chat.style.visibility='hidden';
    chat.hidden=false;
    const topic=detail.value.replace(/\s+/g,' ');
    heading.textContent=topic.length>36 ? Array.from(topic).slice(0,35).join('')+'…' : topic;
    follow.value='';
    follow.updateComplete.then(resizeInput);
    log.replaceChildren();
    appendTurn(detail.value,detail.mode || '工作助手');
  }
  function show(open) {
    main.removeAttribute('data-chat-entering');
    chat.style.visibility='';
    home.inert=open;
    chat.inert=!open;
    chat.hidden=!open;
    main.toggleAttribute('data-chat-open',open);
    document.title=open ? 'MoreAI · 对话' : title;
    if(open)composer.value='';
    main.dispatchEvent(new CustomEvent('chat-view',{detail:open}));
    if(open)back.focus({preventScroll:true});
  }
  return {chat,prepare,show};
};
