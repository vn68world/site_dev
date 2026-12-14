(()=>{
  const menuButton=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#primary-nav');
  if(menuButton&&nav){
    menuButton.addEventListener('click',()=>{
      const open=menuButton.getAttribute('aria-expanded')==='true';
      menuButton.setAttribute('aria-expanded',String(!open));
      menuButton.setAttribute('aria-label',open?'Mở menu':'Đóng menu');
      nav.classList.toggle('is-open',!open);
    });
  }
  const page=document.body.dataset.page;
  const current=document.querySelector(`[data-nav="${page}"]`);
  if(current)current.setAttribute('aria-current','page');
  const year=document.querySelector('[data-year]');
  if(year)year.textContent=new Date().getFullYear();

  const backToTop=document.querySelector('.back-to-top');
  if(backToTop){
    const updateBackToTop=()=>{backToTop.hidden=window.scrollY<320;};
    window.addEventListener('scroll',updateBackToTop,{passive:true});
    updateBackToTop();
    backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  }

  const contacts=document.querySelector('.footer-contact ul');
  if(contacts){
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
    let contactTimer=null;
    let pauseUntil=0;
    let resetPending=false;
    const stopContactScroll=()=>{
      if(contactTimer){window.clearInterval(contactTimer);contactTimer=null;}
    };
    const startContactScroll=()=>{
      stopContactScroll();
      if(window.innerWidth>680||reduceMotion.matches)return;
      contactTimer=window.setInterval(()=>{
        if(Date.now()<pauseUntil||contacts.scrollWidth<=contacts.clientWidth)return;
        const maxScroll=contacts.scrollWidth-contacts.clientWidth;
        if(contacts.scrollLeft>=maxScroll-1){
          if(resetPending)return;
          resetPending=true;
          window.setTimeout(()=>{
            contacts.scrollLeft=0;
            resetPending=false;
          },900);
          return;
        }
        contacts.scrollLeft+=1;
      },40);
    };
    const pauseContactScroll=()=>{pauseUntil=Date.now()+3000;};
    contacts.addEventListener('touchstart',pauseContactScroll,{passive:true});
    contacts.addEventListener('pointerenter',pauseContactScroll);
    contacts.addEventListener('focusin',pauseContactScroll);
    window.addEventListener('resize',startContactScroll);
    reduceMotion.addEventListener('change',startContactScroll);
    startContactScroll();
  }
})();
