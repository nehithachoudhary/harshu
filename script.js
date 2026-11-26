const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
// Keep the complete birthday message together on one continuous letter page.
const letterParagraphs=(window.HARSHU_CONTENT?.letter_pages||[]);
const letterText=$('#letterText');
if(letterText){letterText.textContent=letterParagraphs.join('\n\n');}

// Premium envelope -> letter reveal. No scratch-card step.
(function initBirthdayLetterReveal(){
  const envelope=$('#birthdayEnvelope');
  const openButton=$('#openBirthdayEnvelope');
  const reveal=$('#letterRevealWrap');
  const folded=$('#letterFoldedNote');
  const paper=$('#birthdayLetterPaper');
  const unfold=$('#unfoldBirthdayLetter');
  const fold=$('#foldBirthdayLetter');
  if(!envelope||!openButton||!reveal||!folded||!paper)return;
  reveal.hidden=true;
  folded.hidden=false;
  paper.hidden=true;

  openButton.addEventListener('click',()=>{
    if(envelope.classList.contains('envelope-opened'))return;
    envelope.classList.add('envelope-opened');
    openButton.disabled=true;
    setTimeout(()=>{
      envelope.hidden=true;
      reveal.hidden=false;
      folded.hidden=false;
      paper.hidden=true;
      reveal.classList.remove('letter-reveal-in');
      void reveal.offsetWidth;
      reveal.classList.add('letter-reveal-in');
      folded.classList.remove('folded-note-pop');
      void folded.offsetWidth;
      folded.classList.add('folded-note-pop');
      reveal.scrollIntoView({behavior:'smooth',block:'center'});
      confetti(18);
    },760);
  });

  unfold?.addEventListener('click',()=>{
    folded.hidden=true;
    paper.hidden=false;
    paper.classList.remove('letter-unfolded');
    void paper.offsetWidth;
    paper.classList.add('letter-unfolded');
    paper.scrollIntoView({behavior:'smooth',block:'center'});
    confetti(10);
  });
  fold?.addEventListener('click',()=>{
    paper.classList.remove('letter-unfolded');
    setTimeout(()=>{
      paper.hidden=true;
      folded.hidden=false;
      folded.classList.remove('folded-note-pop');
      void folded.offsetWidth;
      folded.classList.add('folded-note-pop');
    },220);
  });
})();

const reasons=[
  'You always make me smile',
  'You make ordinary moments feel magical',
  'Your heart is kinder than you know',
  'The world feels brighter with you in it'
];
let ri=0,reasonTimer=null;
function setReason(){
  const card=$('#reasonCard');
  const text=$('#reasonText');
  if(!card||!text)return;
  card.classList.remove('reason-changing');
  void card.offsetWidth;
  card.classList.add('reason-changing');
  $('#reasonNumber').textContent=`0${ri+1} / 04`;
  text.textContent=reasons[ri];
  $('#reasonProgress').style.width=((ri+1)*25)+'%';
  card.animate([
    {opacity:.35,transform:'perspective(900px) rotateY(-9deg) translateY(15px) scale(.97)',filter:'blur(3px)'},
    {opacity:1,transform:'perspective(900px) rotateY(0) translateY(0) scale(1)',filter:'blur(0)'}
  ],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)'});
}
function nextReason(){ri=(ri+1)%reasons.length;setReason()}
function previousReason(){ri=(ri+reasons.length-1)%reasons.length;setReason()}
$('#reasonNext').onclick=()=>{nextReason();restartReasonTimer()};
$('#reasonPrev').onclick=()=>{previousReason();restartReasonTimer()};
function restartReasonTimer(){
  clearInterval(reasonTimer);
  reasonTimer=setInterval(nextReason,6500);
}
restartReasonTimer();
$('#reasonCard')?.addEventListener('mouseenter',()=>clearInterval(reasonTimer));
$('#reasonCard')?.addEventListener('mouseleave',restartReasonTimer);
$('#reasonCard')?.addEventListener('focusin',()=>clearInterval(reasonTimer));
$('#reasonCard')?.addEventListener('focusout',restartReasonTimer);
// Friend letters and voice notes supplied in frnds.zip.
const friendData=window.HARSHU_FRIENDS||{letters:[],voiceNotes:[]};
const voiceGrid=$('#voiceNoteGrid');
const friendLetters=$('#friendLetters');
(friendData.voiceNotes||[]).forEach(friend=>{
  const card=document.createElement('article');
  card.className='friend-audio-card';
  if(friend.photo){
    const img=document.createElement('img');
    img.className='audio-avatar friend-photo-avatar';
    img.src=friend.photo;img.alt=friend.name;img.loading='lazy';
    card.append(img);
  }else{
    const avatar=document.createElement('div');avatar.className='audio-avatar';
    avatar.textContent=friend.name.trim().charAt(0).toUpperCase();card.append(avatar);
  }
  const details=document.createElement('div');details.className='friend-audio-details';
  const label=document.createElement('span');label.className='friend-label';label.textContent='A VOICE NOTE FROM';
  const name=document.createElement('b');name.textContent=friend.name;
  const audio=document.createElement('audio');audio.className='friend-audio';audio.controls=true;audio.preload='none';
  const source=document.createElement('source');source.src=friend.audio;
  const ext=friend.audio.split('.').pop().toLowerCase();
  source.type=ext==='mp3'?'audio/mpeg':ext==='ogg'?'audio/ogg':ext==='mp4'?'audio/mp4':ext==='m4a'?'audio/mp4':'audio/wav';
  audio.append(source);
  details.append(label,name,audio);card.append(details);
  voiceGrid?.append(card);
});
(friendData.letters||[]).forEach(friend=>{
  const letter=document.createElement('button');letter.className='open-letter friend-letter';letter.type='button';
  if(friend.photo){
    const img=document.createElement('img');img.className='friend-letter-photo';
    img.src=friend.photo;img.alt=friend.name;img.loading='lazy';letter.append(img);
  }
  const icon=document.createElement('span');icon.className='letter-icon';icon.textContent='💌';
  const name=document.createElement('b');name.textContent=friend.name;
  const description=document.createElement('small');description.textContent='A birthday letter written with love';
  const link=document.createElement('span');link.className='open-link';link.textContent='Open letter →';
  letter.append(icon,name,description,link);
  letter.addEventListener('click',()=>openModal('💌','A letter from '+friend.name,friend.letter));
  friendLetters?.append(letter);
});

function openModal(icon,title,body){$('#modalIcon').textContent=icon;$('#modalTitle').textContent=title;$('#modalBody').textContent=body;$('#letterModal').classList.add('open');$('#letterModal').setAttribute('aria-hidden','false')}$$('[data-close]').forEach(x=>x.onclick=()=>{$('#letterModal').classList.remove('open');$('#letterModal').setAttribute('aria-hidden','true')});document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#letterModal').classList.remove('open');$('#letterModal').setAttribute('aria-hidden','true')}});
function confetti(n=20){for(let i=0;i<n;i++){let s=document.createElement('span');s.className='spark';s.textContent=['✦','♡','✧','·'][Math.floor(Math.random()*4)];s.style.left=Math.random()*100+'vw';s.style.top='-20px';s.style.fontSize=(10+Math.random()*15)+'px';s.style.animationDuration=(1.5+Math.random()*2)+'s';document.body.append(s);setTimeout(()=>s.remove(),4000)}}// Background music: attempt autoplay; browsers may require a visitor gesture for audible playback.
(function initBirthdayMusic(){
  const button=$('#soundToggle');
  if(!button)return;
  const music=new Audio('assets/audio/a-thousand-years-piano-instrumental.mp3');
  music.loop=true;
  music.preload='none';
  music.volume=0;
  let playing=false,fadeFrame=0;
  function fadeTo(target,duration=1500){
    cancelAnimationFrame(fadeFrame);
    const from=music.volume,started=performance.now();
    function step(now){
      const t=Math.min(1,(now-started)/duration);
      music.volume=Math.max(0,Math.min(1,from+(target-from)*t));
      if(t<1)fadeFrame=requestAnimationFrame(step);
      else if(target===0){music.pause();playing=false;updateButton();}
    }
    fadeFrame=requestAnimationFrame(step);
  }
  function updateButton(){
    button.classList.toggle('on',playing);
    button.innerHTML=playing?'♫ <span>Music on · looping</span>':'♫ <span>Music off · tap to play</span>';
    button.setAttribute('aria-pressed',String(playing));
    button.setAttribute('aria-label',playing?'Pause birthday music':'Play birthday music');
  }
  button.addEventListener('click',async()=>{
    if(playing){fadeTo(0,1100);return;}
    try{
      music.volume=0;
      await music.play();
      playing=true;updateButton();fadeTo(.34,1800);
    }catch(error){
      const toast=$('#toast');
      if(toast){
        toast.textContent='Add your licensed piano MP3 to assets/audio to play the birthday music.';
        toast.classList.add('show');
        setTimeout(()=>toast.classList.remove('show'),3600);
      }
      updateButton();
    }
  });
  music.addEventListener('error',()=>{
    if(!playing)return;
    playing=false;updateButton();
  });
  updateButton();
  // Try to start as soon as the page opens. If the browser blocks audible autoplay,
  // the always-visible music control invites the visitor to start it with one click.
  (async()=>{
    try{
      await music.play();
      playing=true;updateButton();fadeTo(.34,2200);
    }catch(error){
      updateButton();
      const toast=$('#toast');
      if(toast){
        toast.textContent='♫ Birthday music is ready — tap the music button to turn it on.';
        toast.classList.add('show');
        setTimeout(()=>toast.classList.remove('show'),5200);
      }
    }
  })();
})();

// Theme picker is available on the demo site; this local recreation keeps the reference Midnight Rose palette.
const sparkleLayer=$('#sparkles');for(let i=0;i<24;i++){let s=document.createElement('span');s.className='spark';s.textContent='✧';s.style.position='absolute';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animation='twinkle '+(2+Math.random()*4)+'s infinite';s.style.opacity='.25';sparkleLayer.append(s)}

// User-supplied photographs: duo photos appear only in the Memories gallery and Memory Book.
(function initMemoryBook(){
  const soloPhotos=["assets/photos/solo/20260904_182406.jpg", "assets/photos/solo/20260904_182447.jpg", "assets/photos/solo/20260904_233526.jpg", "assets/photos/solo/20260905_000247.jpg", "assets/photos/solo/20260905_173803.jpg", "assets/photos/solo/20260905_173928.jpg", "assets/photos/solo/20260905_174013.jpg", "assets/photos/solo/20260905_174020.jpg", "assets/photos/solo/20260921_102613.jpg", "assets/photos/solo/20261014_182059.jpg", "assets/photos/solo/20261014_184535 (1).jpg", "assets/photos/solo/20261014_184535.jpg", "assets/photos/solo/20261014_184613.jpg", "assets/photos/solo/20261029_214741.jpg", "assets/photos/solo/20261114_174247.jpg", "assets/photos/solo/DSC_6807.JPG", "assets/photos/solo/IMG-20250315-WA0038.jpg", "assets/photos/solo/IMG-20250405-WA0071.jpg", "assets/photos/solo/IMG-20250405-WA0366.jpg", "assets/photos/solo/IMG-20250408-WA0010.jpg", "assets/photos/solo/IMG-20250928-WA0060.jpg", "assets/photos/solo/IMG-20251102-WA0088.jpg", "assets/photos/solo/IMG-20251220-WA0056.jpg", "assets/photos/solo/IMG-20260103-WA0026.jpg", "assets/photos/solo/IMG-20260215-WA0017.jpg", "assets/photos/solo/IMG-20260927-WA0019.jpg", "assets/photos/solo/IMG-20261014-WA0140.jpg", "assets/photos/solo/IMG-20261101-WA0025.jpg", "assets/photos/solo/IMG-20261114-WA0249.jpg", "assets/photos/solo/IMG-20261114-WA0255.jpg", "assets/photos/solo/IMG-20261114-WA0319.jpg", "assets/photos/solo/IMG-20261114-WA0386.jpg", "assets/photos/solo/IMG-20261114-WA0508.jpg", "assets/photos/solo/IMG-20261114-WA0536.jpg", "assets/photos/solo/IMG_20260804_204726.jpg", "assets/photos/solo/IMG_4081.jpg", "assets/photos/solo/Screenshot_20261021_234235_Photos.jpg", "assets/photos/solo/Snapchat-1014032061.jpg", "assets/photos/solo/Snapchat-1145709982.jpg", "assets/photos/solo/Snapchat-1178248720.jpg", "assets/photos/solo/Snapchat-1266529883.jpg", "assets/photos/solo/Snapchat-1320704608.jpg", "assets/photos/solo/Snapchat-1469699774.jpg", "assets/photos/solo/Snapchat-1722641147.jpg", "assets/photos/solo/Snapchat-1725034336.jpg", "assets/photos/solo/Snapchat-1739600193.jpg", "assets/photos/solo/Snapchat-179447939.jpg", "assets/photos/solo/Snapchat-1873262024.jpg", "assets/photos/solo/Snapchat-2124195634.jpg", "assets/photos/solo/Snapchat-2146502543.jpg", "assets/photos/solo/Snapchat-219098978.jpg", "assets/photos/solo/Snapchat-422024379.jpg", "assets/photos/solo/Snapchat-428586671.jpg", "assets/photos/solo/Snapchat-49587400.jpg", "assets/photos/solo/Snapchat-51353987.jpg", "assets/photos/solo/Snapchat-707480073.jpg", "assets/photos/solo/Snapchat-90857659.jpg", "assets/photos/solo/Snapchat-954715244.jpg", "assets/photos/solo/Snapchat-972611431.jpg"];
  const duoPhotos=["assets/photos/duo/IMG-20241026-WA0022.jpg", "assets/photos/duo/IMG-20241129-WA0008.jpg", "assets/photos/duo/IMG-20250220-WA0007.jpg", "assets/photos/duo/IMG-20250408-WA0014.jpg", "assets/photos/duo/IMG-20250408-WA0103.jpg", "assets/photos/duo/IMG-20250803-WA0077.jpg", "assets/photos/duo/IMG-20260311-WA0010.jpg", "assets/photos/duo/Snapchat-1500742373.jpg", "assets/photos/duo/Snapchat-1555198450.jpg", "assets/photos/duo/Snapchat-1773126946.jpg", "assets/photos/duo/Snapchat-2014204632.jpg", "assets/photos/duo/Snapchat-2075663226.jpg", "assets/photos/duo/Snapchat-34207160.jpg", "assets/photos/duo/Snapchat-36508660.jpg", "assets/photos/duo/Snapchat-382180133.jpg", "assets/photos/duo/Snapchat-391241668.jpg", "assets/photos/duo/Snapchat-538258047.jpg", "assets/photos/duo/Snapchat-899662199.jpg", "assets/photos/duo/Snapchat-962281163.jpg", "assets/photos/duo/Snapchat-995410956.jpg"];
  const captions=[['A little moment to keep','A page from the photo album.'],['A favourite frame','Some photographs always deserve another look.'],['A smile to remember','A moment saved just as it was.']];
  const heart=document.getElementById('heartMemory'),grid=document.getElementById('memoryGrid');
  const modal=document.getElementById('memoryModal'),modalImg=document.getElementById('memoryModalImage'),modalTitle=document.getElementById('memoryModalTitle'),modalCaption=document.getElementById('memoryModalCaption');
  function openMemory(src,title,caption){modalImg.src=src;modalTitle.textContent=title;modalCaption.textContent=caption;modal.classList.add('open');modal.setAttribute('aria-hidden','false');}
  if(grid) duoPhotos.forEach((src,i)=>{const [title,caption]=captions[i%captions.length];const card=document.createElement('button');card.type='button';card.className='memory-card photo-memory';card.style.setProperty('--card-index',i);const img=document.createElement('img');img.src=src;img.alt='A duo memory '+(i+1);img.loading='lazy';const label=document.createElement('span');label.className='memory-label';label.textContent=title;card.append(img,label);card.addEventListener('click',()=>openMemory(src,title,caption));grid.append(card);});
  if(heart){const shape=['0110110','1111111','1111111','0111110','0011100','0001000'];heart.style.gridTemplateColumns='repeat(7,minmax(0,1fr))';heart.style.gridTemplateRows='repeat(6,minmax(0,1fr))';heart.style.aspectRatio='7 / 6';let n=0;shape.forEach((line,r)=>[...line].forEach((cell,c)=>{if(cell!=='1')return;const tile=document.createElement('button');tile.type='button';tile.className='heart-tile';const src=soloPhotos[n%soloPhotos.length];const img=document.createElement('img');img.src=src;img.alt='';img.loading='lazy';tile.append(img);tile.style.gridColumn=String(c+1);tile.style.gridRow=String(r+1);tile.style.animationDelay=(n*22)+'ms';tile.setAttribute('aria-label','Open solo photograph '+(n+1));tile.addEventListener('click',()=>openMemory(src,'A little piece of the heart','One of your favourite solo photographs.'));heart.append(tile);n++;}));}
  const close=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');};document.getElementById('memoryModalClose')?.addEventListener('click',close);modal?.addEventListener('click',e=>{if(e.target===modal)close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
})();

// Secret letters open as small personal notes.
document.querySelectorAll('.secret-letter').forEach(card=>{
  const exactMessage=window.HARSHU_CONTENT?.secret_letters?.[card.dataset.secret]||'';
  card.addEventListener('click',()=>openModal('💌',card.dataset.secret||'A little note',exactMessage));
});

// Gentle floating photo polaroids along the page edges.
(function addFloatingMemories(){
  const layer=document.getElementById('floatingMemories');
  if(!layer)return;
  const files=["assets/photos/solo/20260904_182406.jpg", "assets/photos/solo/20260904_182447.jpg", "assets/photos/solo/20260904_233526.jpg", "assets/photos/solo/20260905_000247.jpg", "assets/photos/solo/20260905_173803.jpg", "assets/photos/solo/20260905_173928.jpg", "assets/photos/solo/20260905_174013.jpg", "assets/photos/solo/20260905_174020.jpg", "assets/photos/solo/20260921_102613.jpg", "assets/photos/solo/20261014_182059.jpg", "assets/photos/solo/20261014_184535 (1).jpg", "assets/photos/solo/20261014_184535.jpg"];
  const placements=[
    ['2%','16%'],['88%','23%'],['1%','43%'],['91%','51%'],
    ['3%','72%'],['87%','79%'],['15%','88%'],['78%','10%'],
    ['9%','31%'],['84%','64%'],['5%','57%'],['92%','36%']
  ];
  const cards=[];
  files.forEach((src,i)=>{
    const card=document.createElement('div');
    card.className='floating-memory-card floating-memory-card-'+(i%6+1);
    card.style.left=placements[i][0];card.style.top=placements[i][1];
    card.style.setProperty('--float-delay',(-i*0.83)+'s');
    const img=document.createElement('img');img.src=src;img.alt='';img.loading='lazy';
    const mark=document.createElement('span');mark.textContent=['♡','✦','✧','♥'][i%4];
    card.append(img,mark);layer.append(card);cards.push(card);
  });
  // A restrained parallax drift: the floating photographs subtly rearrange as the page scrolls.
  let ticking=false;
  const update=()=>{
    const y=window.scrollY||0;
    cards.forEach((card,i)=>{
      const drift=((y*(0.035+(i%4)*0.012))%150);
      const side=i%2===0?1:-1;
      card.style.setProperty('--scroll-drift',(drift*side)+'px');
      card.style.setProperty('--scroll-tilt',((Math.sin(y/260+i)*3))+'deg');
    });
    ticking=false;
  };
  window.addEventListener('scroll',()=>{
    if(!ticking){window.requestAnimationFrame(update);ticking=true;}
  },{passive:true});
  update();
})();;




// Cute floating emoji constellation: every heart, rose, sparkle and letter
// continuously travels from the bottom of the screen to the top, then loops.
(function initFloatingEmojiConstellation(){
  const layer=$('#floatingEmojiLayer');if(!layer)return;
  const icons=['💗','🌹','✧','💌','♡','✨','🎀','⭐','💕','🌷'];
  const count=14;
  for(let i=0;i<count;i++){
    const item=document.createElement('span');
    item.className='drifting-emoji';
    item.textContent=icons[i%icons.length];
    item.style.left=((i*37)%97)+'%';
    item.style.setProperty('--emoji-delay',(-((i/count)*22 + (i%4)*.7))+'s');
    item.style.setProperty('--emoji-duration',(22+(i%6)*3.5)+'s');
    item.style.setProperty('--emoji-size',(12+(i%4)*4)+'px');
    item.style.setProperty('--emoji-drift',((i%2===0?1:-1)*(8+(i%6)*5))+'px');
    item.style.setProperty('--emoji-rotation',((i%2===0?1:-1)*(10+(i%5)*5))+'deg');
    layer.append(item);
  }
})();
// Delicate emoji garlands between content sections, changing gently as the page scrolls.
(function addCuteSectionGarlands(){
  const main=document.querySelector('main');
  if(!main)return;
  const sections=[...main.querySelectorAll(':scope > section.section')].filter(s=>!s.classList.contains('hero')&&!s.classList.contains('closing-section'));
  const garlands=['♡　✧　🌷　✦　💌　✧　♡','✦　💗　✧　🧸　♡　🌹　✦','💌　✧　♡　✨　🌷　♡　✧'];
  sections.forEach((section,i)=>{
    const divider=document.createElement('div');divider.className='cute-section-garland';
    divider.setAttribute('aria-hidden','true');
    divider.innerHTML=`<span class="garland-line"></span><span class="garland-icons">${garlands[i%garlands.length]}</span><span class="garland-line"></span>`;
    section.after(divider);
  });
})();

// A tiny heart cursor replaces the default pointer throughout the birthday world.
// Reveal each section and its keepsakes as it enters the viewport.
(function initScrollReveal(){
  const sections=[...document.querySelectorAll('main > .section')];
  if(!('IntersectionObserver' in window)){sections.forEach(s=>s.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.08,rootMargin:'0px 0px -45px 0px'});
  sections.forEach(section=>observer.observe(section));
})();

// True page-flip album powered by StPageFlip (soft-page engine, not a CSS imitation).
(function initRealPageFlip(){
  const host=document.getElementById('pageFlipBook');
  if(!host)return;
  const photoPaths=["assets/photos/duo/IMG-20241026-WA0022.jpg", "assets/photos/duo/IMG-20241129-WA0008.jpg", "assets/photos/duo/IMG-20250220-WA0007.jpg", "assets/photos/duo/IMG-20250408-WA0014.jpg", "assets/photos/duo/IMG-20250408-WA0103.jpg", "assets/photos/duo/IMG-20250803-WA0077.jpg", "assets/photos/duo/IMG-20260311-WA0010.jpg", "assets/photos/duo/Snapchat-1500742373.jpg", "assets/photos/duo/Snapchat-1555198450.jpg", "assets/photos/duo/Snapchat-1773126946.jpg", "assets/photos/duo/Snapchat-2014204632.jpg", "assets/photos/duo/Snapchat-2075663226.jpg", "assets/photos/duo/Snapchat-34207160.jpg", "assets/photos/duo/Snapchat-36508660.jpg", "assets/photos/duo/Snapchat-382180133.jpg", "assets/photos/duo/Snapchat-391241668.jpg", "assets/photos/duo/Snapchat-538258047.jpg", "assets/photos/duo/Snapchat-899662199.jpg", "assets/photos/duo/Snapchat-962281163.jpg", "assets/photos/duo/Snapchat-995410956.jpg"];
  const captions=[
    ['The first page','Every beautiful story begins with little moments like these.'],
    ['A smile to remember','Some photographs bring back the happiest feelings.'],
    ['A little sunshine','A lovely moment, saved exactly as it was.'],
    ['The in-between moments','The ordinary days often become our favourite stories.'],
    ['A favourite frame','A memory worth coming back to, again and again.'],
    ['Little things, big feelings','The smallest moments can mean the most.'],
    ['A day in our story','Another page from the memories we keep close.'],
    ['Forever a favourite','Some pictures deserve a permanent place in the album.'],
    ['A moment to hold onto','A little piece of happiness between these pages.'],
    ['The golden details','The moments that make our story feel like ours.'],
    ['A memory in bloom','Keeping this beautiful chapter close to heart.'],
    ['One for the album','A photograph today, a treasured memory tomorrow.'],
    ['The story continues','There are always more moments waiting to be made.'],
    ['A page full of love','A reminder of all the good things around us.'],
    ['More than a picture','Every image carries a feeling of its own.'],
    ['To be continued','The best memories are still waiting just around the corner.']
  ];
  function makePage(index){
    const page=document.createElement('article');
    page.className='album-page';
    const inner=document.createElement('div');inner.className='album-page-inner';
    const num=document.createElement('span');num.className='album-page-number';num.textContent=String(index+1).padStart(2,'0');
    const mat=document.createElement('div');mat.className='album-photo-mat';
    const img=document.createElement('img');img.src=photoPaths[index];img.alt=`Memory photograph ${index+1}`;
    const title=document.createElement('h3');title.textContent=captions[index%captions.length][0];
    const caption=document.createElement('p');caption.textContent=captions[index%captions.length][1];
    const heart=document.createElement('span');heart.className='album-page-heart';heart.textContent='♡';
    mat.appendChild(img);inner.append(num,mat,title,caption,heart);page.appendChild(inner);
    return page;
  }
  function makeBackCover(){
    const page=document.createElement('article');page.className='album-page album-back-page';page.dataset.density='hard';
    page.innerHTML=`<div class="album-cover-inner album-back-inner"><span class="album-cover-flower">✦</span><span class="album-cover-kicker">THE STORY CONTINUES</span><h3>More memories<br><em>to come</em></h3><span class="album-cover-divider">♡ ─────── ♡</span><p>The best chapters<br>are still ahead.</p><span class="album-cover-bottom">ALWAYS WITH LOVE</span></div>`;
    return page;
  }
  for(let i=0;i<photoPaths.length;i++)host.appendChild(makePage(i));
  host.appendChild(makeBackCover());
  const note=document.querySelector('.real-book-hint');
  function start(){
    if(!window.St||!window.St.PageFlip){
      if(note)note.textContent='Connect to the internet to load the realistic page-turn album.';
      return;
    }
    const flip=new St.PageFlip(host,{
      width:430,height:570,size:'stretch',
      minWidth:290,maxWidth:1000,minHeight:390,maxHeight:720,
      drawShadow:true,maxShadowOpacity:0.32,flippingTime:1050,
      usePortrait:true,startPage:0,autoSize:true,showCover:true,
      mobileScrollSupport:false,swipeDistance:24,clickEventForward:true,
      useMouseEvents:true,disableFlipByClick:false,startZIndex:20
    });
    flip.loadFromHTML(host.querySelectorAll('.album-page'));
    flip.on('flip',e=>{
      if(note)note.textContent=`MEMORY ${Math.min(e.data+1,18)} OF 18 · DRAG OR CLICK A PAGE CORNER`;
    });
  }
  if(window.St&&window.St.PageFlip)start();
  else window.addEventListener('load',start,{once:true});
})();
