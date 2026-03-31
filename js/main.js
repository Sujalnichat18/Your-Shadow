  // Cursor
  const cursor=document.getElementById('cursor'),ring=document.getElementById('cursorRing');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
  (function anim(){cursor.style.left=mx+'px';cursor.style.top=my+'px';rx+=(mx-rx)*0.1;ry+=(my-ry)*0.1;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(anim);})();

  // Navbar
  const nav=document.getElementById('navbar');
  window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>60));

  // Scroll reveal
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');}),{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

  // CTA submit
  function handleSubmit(e){
    e.preventDefault();
    const btn=e.target.querySelector('button');
    btn.textContent='Sent! We\'ll call you within 24hrs ✓';
    btn.style.background='var(--white)';btn.style.color='var(--black)';
    setTimeout(()=>{btn.innerHTML='Get Free Audit <i class="bi bi-arrow-right"></i>';btn.style.background='';btn.style.color='';e.target.reset();},3500);
  }