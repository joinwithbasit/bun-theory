
(()=>{const section=document.getElementById('bxBrand');if(!section||section.dataset.ready)return;section.dataset.ready='1';const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;const cards=[...section.querySelectorAll('.be-card')];section.addEventListener('click',e=>{const b=e.target.closest('.be-toggle');if(!b)return;const p=b.nextElementSibling;const open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));p.hidden=open;if(!open&&!reduced&&p.animate)p.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});});if(!reduced&&matchMedia('(pointer:fine)').matches)cards.filter(c=>c.querySelector('img')).forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--be-x',((e.clientX-r.left)/r.width-.5)*18+'px');c.style.setProperty('--be-y',((e.clientY-r.top)/r.height-.5)*18+'px');c.style.setProperty('--be-scale','1.04');});c.addEventListener('pointerleave',()=>{c.style.removeProperty('--be-x');c.style.removeProperty('--be-y');c.style.removeProperty('--be-scale');});});if(!reduced&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;observer.unobserve(entry.target);if(entry.target.animate)entry.target.animate([{opacity:.3,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:Math.min(cards.indexOf(entry.target)*70,210),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});}),{threshold:.15});cards.forEach(c=>observer.observe(c));}})();

;


(()=>{

'use strict';

const root=document.getElementById('bunX');

if(!root||root.dataset.ready)return;

root.dataset.ready='1';

const $=s=>root.querySelector(s);
const $$=s=>[...root.querySelectorAll(s)];

const reduced=matchMedia(
  '(prefers-reduced-motion:reduce)'
).matches;

const base='./assets/';

const img=n=>base+(n===0?'image.webp':`image-${n}.webp`);

const money=n=>'Rs. '+n.toLocaleString('en-PK');

const categories=[

  {
    name:'Burgers',
    short:'Burgers',
    img:6,
    bg:'#ffc52c',
    fg:'#17110a',
    title:'Big bite.<br>Big energy.',
    desc:'Serious burgers for serious cravings.',
    feature:'deluxe'
  },

  {
    name:'Loaded Fries',
    short:'Fries',
    img:7,
    bg:'#b84729',
    fg:'#fff0dc',
    title:'Get a little<br>messy.',
    desc:'Golden, cheesy and loaded beyond limits.',
    feature:'fries'
  },

  {
    name:'Wings & Bites',
    short:'Wings',
    img:8,
    bg:'#76503b',
    fg:'#fff0dc',
    title:'Bring<br>the heat.',
    desc:'Big flavor with a satisfying kick.',
    feature:'wings'
  },

  {
    name:'Shakes',
    short:'Shakes',
    img:9,
    bg:'#dfb5bd',
    fg:'#321c25',
    title:'Shake<br>things up.',
    desc:'A little sweetness goes a long way.',
    feature:'shake'
  }

];

const products=[

  {
    id:'deluxe',
    name:'The Deluxe',
    cat:0,
    img:6,
    price:1350,
    desc:'Double beef, fresh lettuce and rich signature sauce.'
  },

  {
    id:'fries',
    name:'The Cheesy Mess',
    cat:1,
    img:7,
    price:550,
    desc:'Golden fries loaded with cheddar and signature toppings.'
  },

  {
    id:'wings',
    name:'Buffalo Heat',
    cat:2,
    img:8,
    price:750,
    desc:'Chicken wings tossed in a bold buffalo glaze.'
  },

  {
    id:'shake',
    name:'Shake Theory',
    cat:3,
    img:9,
    price:450,
    desc:'Thick and creamy milkshake in your favorite flavor.',
    options:['Chocolate','Strawberry','Vanilla Caramel']
  },

  {
    id:'tenders',
    name:'Golden Crunch',
    cat:2,
    img:11,
    price:650,
    desc:'Golden crispy chicken tenders with dipping sauce.'
  },

  {
    id:'combo',
    name:'Ultimate Lab Box',
    cat:4,
    img:10,
    price:1950,
    desc:'Burger, loaded fries, wings and an ice-cold cola.'
  },

  {
    id:'snack',
    name:'Snack Attack',
    cat:4,
    img:7,
    price:799,
    old:1000,
    desc:'Loaded fries and your choice of milkshake.',
    options:['Chocolate','Strawberry','Vanilla Caramel']
  }

];

const allCategories=[
  ...categories,
  {
    name:'Combos',
    bg:'#84966d',
    fg:'#172014',
    img:10
  }
];

const getProduct=id=>products.find(p=>p.id===id);

const style=p=>{

  const c=allCategories[p.cat];

  return `--bg:${c.bg};--fg:${c.fg}`;

};

let active=0;
let filter='All';
let search='';
let selected=null;
let quantity=1;
let sourceImage=null;
let toastTimer;
let cart=[];

const key='bunTheoryV3Cart';

try{

  const saved=JSON.parse(localStorage.getItem(key)||'[]');

  if(Array.isArray(saved)){

    cart=saved.filter(x=>
      getProduct(x.id)&&
      Number.isInteger(x.qty)&&
      x.qty>0&&x.qty<=99&&
      typeof x.flavor==='string'
    );

  }

}catch(e){}

/* HERO ASSET PRELOADING */

categories.forEach(c=>{

  const image=new Image();

  image.src=img(c.img);

});

/* HERO SWITCHER */

$('.bx-switcher').innerHTML=categories.map((c,i)=>`

  <button data-hero="${i}" aria-label="Show ${c.name}">
    <img src="${img(c.img)}" alt="">
    <span>${c.short}</span>
  </button>

`).join('');

const hero=$('.bx-hero');

function showHero(i,animate=true){

  active=i;

  const c=categories[i];
  const p=getProduct(c.feature);

  hero.style.setProperty('--hero',c.bg);
  hero.style.setProperty('--ink',c.fg);

  $('.bx-heroimage img').src=img(c.img);
  $('.bx-heroimage img').alt=c.name;

  $('.bx-herocopy h1').innerHTML=c.title;
  $('.bx-herocopy p').textContent=c.desc;
  $('.bx-heroprice strong').textContent=money(p.price);

  $('.bx-herotop span:last-child').textContent=
    '0'+(i+1)+' — 04';

  $$('.bx-switcher button').forEach((b,j)=>{

    b.classList.toggle('active',i===j);
    b.setAttribute('aria-pressed',i===j);

  });

  if(animate&&!reduced){

    $('.bx-heroimage img').animate([

      {opacity:0,transform:'translateX(90px) scale(.85) rotate(7deg)'},
      {opacity:1,transform:'translateX(0) scale(1) rotate(0)'}

    ],{

      duration:850,
      easing:'cubic-bezier(.16,1,.3,1)'

    });

    $('.bx-herocopy').animate([

      {opacity:0,transform:'translateY(25px)'},
      {opacity:1,transform:'translateY(0)'}

    ],{duration:600,easing:'ease-out'});

  }

}

let elapsed=0;
let lastTime=0;
let heroVisible=true;
let heroPaused=false;

new IntersectionObserver(entries=>{

  heroVisible=entries[0].isIntersecting;

},{threshold:.2}).observe(hero);

hero.addEventListener('pointerenter',()=>heroPaused=true);
hero.addEventListener('pointerleave',()=>heroPaused=false);

hero.addEventListener('focusin',()=>heroPaused=true);
hero.addEventListener('focusout',e=>{

  if(!hero.contains(e.relatedTarget))heroPaused=false;

});

function autoplay(t){

  const dt=Math.min(t-(lastTime||t),100);

  lastTime=t;

  if(heroVisible&&!heroPaused&&!document.hidden){

    elapsed+=dt;

    if(elapsed>=6500){

      elapsed=0;

      showHero((active+1)%categories.length);

    }

  }

  $('.bx-progress i').style.width=
    (elapsed/6500*100)+'%';

  requestAnimationFrame(autoplay);

}

if(!reduced)requestAnimationFrame(autoplay);

/* HERO DEPTH */

if(!reduced&&matchMedia('(pointer:fine)').matches){

  hero.addEventListener('pointermove',e=>{

    const b=hero.getBoundingClientRect();

    const x=(e.clientX-b.left-b.width/2)*.035;
    const y=(e.clientY-b.top-b.height/2)*.035;

    $('.bx-heroimage').style.transform=
      `translate3d(${x}px,${y}px,0)`;

  });

  hero.addEventListener('pointerleave',()=>{

    $('.bx-heroimage').style.transform='';

  });

}

/* BENTO CATEGORIES */

$('.bx-categories').innerHTML=categories.map((c,i)=>`

  <button class="bx-category ${i===0?'active':''}"
    style="--bg:${c.bg};--fg:${c.fg}"
    data-category="${i}">

    <small>0${i+1} / EXPLORE</small>

    <img src="${img(c.img)}" alt="">

    <strong>${c.name} <svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.12em;flex-shrink:0"><path d="M5 19 19 5 M5 5h14v14"/></svg></strong>

  </button>

`).join('');

$$('.bx-category').forEach(b=>{

  b.addEventListener('pointerenter',()=>{

    $$('.bx-category').forEach(x=>
      x.classList.toggle('active',x===b)
    );

  });

});

/* MENU FILTERS */

function renderMenu(){

  $('.bx-filters').innerHTML=

    ['All',...allCategories.map(c=>c.name)]
      .map(c=>`

        <button data-filter="${c}"
          class="${filter===c?'active':''}"
          aria-pressed="${filter===c}">
          ${c}
        </button>

      `).join('');

  const list=products.filter(p=>

    (filter==='All'||allCategories[p.cat].name===filter)

    &&

    (p.name+' '+p.desc+' '+allCategories[p.cat].name)
      .toLowerCase().includes(search)

  );

  $('.bx-products').innerHTML=list.length?

    list.map(p=>`

      <article class="bx-product" style="${style(p)}">

        <small>${allCategories[p.cat].name}</small>

        <img src="${img(p.img)}" alt="${p.name}" loading="lazy">

        <h3>${p.name}</h3>

        <p>${p.desc}</p>

        <div class="bx-product-bottom">

          <strong>${money(p.price)}</strong>

          <button data-product="${p.id}"
            aria-label="View ${p.name}">+</button>

        </div>

      </article>

    `).join(''):

    '<p>No matching food. Try another search.</p>';

  if(!reduced){

    $$('.bx-product').forEach((p,i)=>{

      p.animate([

        {opacity:0,transform:'translateY(18px) scale(.97)'},
        {opacity:1,transform:'translateY(0) scale(1)'}

      ],{

        duration:450,
        delay:Math.min(i*45,200),
        easing:'cubic-bezier(.2,.8,.2,1)',
        fill:'backwards'

      });

    });

  }

}

/* DEALS */

$('.bx-deals').innerHTML=['combo','snack'].map(id=>{

  const p=getProduct(id);

  return `

    <article class="bx-deal" style="${style(p)}">

      <small>
        ${p.old?'SAVE '+money(p.old-p.price):'SIGNATURE COMBO'}
      </small>

      <h3>${p.name}</h3>

      <img src="${img(p.img)}" alt="${p.name}">

      <p>${p.desc}</p>

      <button data-product="${p.id}">
        Grab the deal · ${money(p.price)} <svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.12em;flex-shrink:0"><path d="M5 19 19 5 M5 5h14v14"/></svg>
      </button>

    </article>

  `;

}).join('');

/* SHARED ELEMENT PRODUCT TRANSITION */

const spot=$('.bx-spotlight');

function openProduct(id,source){

  const p=getProduct(id);

  if(!p||spot.open)return;

  selected=p;
  quantity=1;
  sourceImage=source||null;

  const c=allCategories[p.cat];

  spot.style.setProperty('--bg',c.bg);
  spot.style.setProperty('--fg',c.fg);

  $('.bx-spot-name').textContent=p.name;
  $('.bx-spot-category').textContent=c.name;
  $('.bx-spot-desc').textContent=p.desc;

  const target=$('.bx-spot-img');

  target.src=img(p.img);
  target.alt=p.name;

  $('.bx-options').innerHTML=p.options?

    `<label>Choose your flavor
      <select name="flavor">
        ${p.options.map(x=>`<option>${x}</option>`).join('')}
      </select>
    </label>`:'';

  updateQuantity();

  const start=sourceImage?
    sourceImage.getBoundingClientRect():null;

  spot.showModal();

  if(!reduced){

    if(start&&start.width>0){

      const end=target.getBoundingClientRect();

      const dx=start.left+start.width/2-
        (end.left+end.width/2);

      const dy=start.top+start.height/2-
        (end.top+end.height/2);

      const scale=Math.min(
        start.width/end.width,
        start.height/end.height
      );

      target.animate([

        {
          transform:`translate(${dx}px,${dy}px) scale(${scale})`,
          opacity:.8
        },

        {
          transform:'translate(0,0) scale(1)',
          opacity:1
        }

      ],{

        duration:700,
        easing:'cubic-bezier(.16,1,.3,1)'

      });

    }else{

      target.animate([

        {opacity:0,transform:'scale(.7)'},
        {opacity:1,transform:'scale(1)'}

      ],{duration:600,easing:'ease-out'});

    }

    $('.bx-spot-info').animate([

      {opacity:0,transform:'translateX(35px)'},
      {opacity:1,transform:'translateX(0)'}

    ],{duration:600,easing:'ease-out'});

  }

}

function updateQuantity(){

  $('.bx-qvalue').textContent=quantity;

  if(selected){

    $('.bx-spot-price').textContent=
      money(selected.price*quantity);

  }

}

/* MAGNETIC FOOD FLIGHT */

function flyFood(src,start){

  if(reduced||!start)return;

  const destination=$('.bx-floating').getBoundingClientRect();

  const clone=document.createElement('img');

  clone.src=src;

  Object.assign(clone.style,{

    position:'fixed',
    left:start.left+'px',
    top:start.top+'px',
    width:start.width+'px',
    height:start.height+'px',
    objectFit:'contain',
    pointerEvents:'none',
    zIndex:'2147483647',
    filter:'drop-shadow(0 10px 12px #0004)'

  });

  document.body.appendChild(clone);

  const dx=destination.left+destination.width/2-
    (start.left+start.width/2);

  const dy=destination.top+destination.height/2-
    (start.top+start.height/2);

  const motion=clone.animate([

    {
      transform:'translate(0,0) scale(1)',
      opacity:1
    },

    {
      transform:`translate(${dx*.35}px,${dy*.25-80}px) scale(.45)`,
      opacity:1,
      offset:.45
    },

    {
      transform:`translate(${dx}px,${dy}px) scale(.06)`,
      opacity:.15
    }

  ],{

    duration:850,
    easing:'cubic-bezier(.3,.1,.3,1)'

  });

  motion.onfinish=()=>{

    clone.remove();

    $('.bx-floating').animate([

      {transform:'scale(1)'},
      {transform:'scale(1.12)'},
      {transform:'scale(1)'}

    ],{duration:400});

  };

  motion.oncancel=()=>clone.remove();

}

/* CART ENGINE */

function save(){

  try{

    localStorage.setItem(key,JSON.stringify(cart));

  }catch(e){}

  renderCart();

}

function notify(text){

  $('.bx-toast').textContent=text;

  $('.bx-toast').classList.add('show');

  clearTimeout(toastTimer);

  toastTimer=setTimeout(()=>{

    $('.bx-toast').classList.remove('show');

  },2300);

}

function add(id,flavor,qty){

  const found=cart.find(x=>
    x.id===id&&x.flavor===flavor
  );

  if(found){

    found.qty=Math.min(99,found.qty+qty);

  }else{

    cart.push({id,flavor,qty});

  }

  save();

}

$('.bx-productform').addEventListener('submit',e=>{

  e.preventDefault();

  if(!selected)return;

  const p=selected;

  const flavor=new FormData(e.target).get('flavor')||'';

  const start=$('.bx-spot-img').getBoundingClientRect();

  add(p.id,flavor,quantity);

  spot.close();

  flyFood(img(p.img),start);

  notify(p.name+' added to your tray');

});

function renderCart(){

  const count=cart.reduce((s,x)=>s+x.qty,0);

  const total=cart.reduce((s,x)=>
    s+getProduct(x.id).price*x.qty,0
  );

  $$('.bx-count').forEach(x=>x.textContent=count);

  $('.bx-floating-price').textContent=money(total);
  $('.bx-carttotal strong').textContent=money(total);

  const serving=$('.bx-serving-inner');

  const previous=new Map(

    [...serving.children]
      .filter(x=>x.dataset.key)
      .map(x=>[x.dataset.key,x.getBoundingClientRect()])

  );

  serving.replaceChildren();

  $('.bx-cartitems').replaceChildren();

  if(!cart.length){

    serving.textContent='Your tray is waiting for something delicious.';

  }

  cart.forEach((x,i)=>{

    const p=getProduct(x.id);

    const tile=document.createElement('div');

    tile.className='bx-tray-food';
    tile.dataset.key=x.id+'-'+x.flavor;

    const image=document.createElement('img');

    image.src=img(p.img);
    image.alt=p.name;

    const badge=document.createElement('span');

    badge.textContent='×'+x.qty;

    tile.append(image,badge);

    serving.append(tile);

    const row=document.createElement('div');

    row.className='bx-cartrow';

    const info=document.createElement('div');

    const name=document.createElement('strong');

    name.textContent=p.name+(x.flavor?' — '+x.flavor:'');

    const price=document.createElement('div');

    price.textContent=money(p.price*x.qty);

    info.append(name,price);

    const controls=document.createElement('div');

    controls.className='bx-cartrow-controls';

    controls.innerHTML=`

      <button data-cart="${i}" data-delta="-1"
        aria-label="Decrease quantity">−</button>

      <b>${x.qty}</b>

      <button data-cart="${i}" data-delta="1"
        aria-label="Increase quantity">+</button>

    `;

    row.append(info,controls);

    $('.bx-cartitems').append(row);

  });

  if(!reduced&&$('.bx-tray').open){

    [...serving.children].forEach(el=>{

      const old=previous.get(el.dataset.key);
      const now=el.getBoundingClientRect();

      if(old){

        el.animate([

          {transform:`translate(${old.left-now.left}px,${old.top-now.top}px)`},
          {transform:'translate(0,0)'}

        ],{

          duration:450,
          easing:'cubic-bezier(.2,.8,.2,1)'

        });

      }else{

        el.animate([

          {opacity:0,transform:'scale(.5)'},
          {opacity:1,transform:'scale(1)'}

        ],{duration:450});

      }

    });

  }

  $('.bx-checkout button').disabled=!count;

}

/* CHECKOUT */

$('.bx-checkout').elements.method.addEventListener('change',e=>{

  const delivery=e.target.value==='Delivery';

  $('.bx-address').hidden=!delivery;

  $('.bx-checkout').elements.address.required=delivery;

});

$('.bx-checkout').addEventListener('submit',e=>{

  e.preventDefault();

  if(!cart.length)return;

  cart=[];

  save();

  $('.bx-tray').close();

  e.target.reset();

  $('.bx-address').hidden=false;

  e.target.elements.address.required=true;

  notify('Demo order confirmed. No real order sent.');

});

/* CENTRAL INTERACTIONS */

root.addEventListener('click',e=>{

  const b=e.target.closest('button');

  if(!b||b.disabled)return;

  if(b.hasAttribute('data-hero')){

    elapsed=0;

    showHero(+b.dataset.hero);

  }

  else if(b.hasAttribute('data-explore')){

    filter=categories[active].name;

    search='';

    $('.bx-search').value='';

    renderMenu();

    $('#bxMenu').scrollIntoView({
      behavior:reduced?'auto':'smooth'
    });

  }

  else if(b.hasAttribute('data-feature')){

    openProduct(
      categories[active].feature,
      $('.bx-heroimage img')
    );

  }

  else if(b.hasAttribute('data-category')){

    const i=+b.dataset.category;

    filter=categories[i].name;

    search='';

    $('.bx-search').value='';

    $$('.bx-category').forEach((x,j)=>
      x.classList.toggle('active',i===j)
    );

    renderMenu();

    $('.bx-menubar').scrollIntoView({
      behavior:reduced?'auto':'smooth',
      block:'start'
    });

  }

  else if(b.hasAttribute('data-filter')){

    filter=b.dataset.filter;

    renderMenu();

  }

  else if(b.hasAttribute('data-product')){

    openProduct(
      b.dataset.product,
      b.closest('article')?.querySelector('img')
    );

  }

  else if(b.hasAttribute('data-quantity')){

    quantity=Math.max(1,Math.min(20,
      quantity+Number(b.dataset.quantity)
    ));

    updateQuantity();

  }

  else if(b.hasAttribute('data-tray')){

    const tray=$('.bx-tray');

    if(!tray.open){

      tray.showModal();

      renderCart();

      if(!reduced){

        tray.animate([

          {transform:'translateX(100%)'},
          {transform:'translateX(0)'}

        ],{

          duration:500,
          easing:'cubic-bezier(.16,1,.3,1)'

        });

      }

    }

  }

  else if(b.hasAttribute('data-close')){

    b.closest('dialog').close();

  }

  else if(b.hasAttribute('data-cart')){

    const i=+b.dataset.cart;

    if(!cart[i])return;

    cart[i].qty=Math.min(
      99,
      cart[i].qty+Number(b.dataset.delta)
    );

    if(cart[i].qty<=0)cart.splice(i,1);

    save();

  }

});

$('.bx-search').addEventListener('input',e=>{

  search=e.target.value.trim().toLowerCase();

  renderMenu();

});

/* SMOOTH LOCAL NAVIGATION */

root.addEventListener('click',e=>{

  const a=e.target.closest('a[href^="#"]');

  if(!a)return;

  const target=root.querySelector(a.getAttribute('href'));

  if(target){

    e.preventDefault();

    target.scrollIntoView({
      behavior:reduced?'auto':'smooth'
    });

  }

});

/* MODAL SCROLL MANAGEMENT */

$$('dialog').forEach(d=>{

  const observer=new MutationObserver(()=>{

    document.body.style.overflow=
      $$('dialog').some(x=>x.open)?'hidden':'';

  });

  observer.observe(d,{
    attributes:true,
    attributeFilter:['open']
  });

});

/* FEAST COMPOSER — uses the original menu and cart engine */
(()=>{
 const section=$('#bxFeast');
 const f=s=>section.querySelector(s);
 const slots=[['01 / MAIN COURSE',['deluxe','tenders','wings']],['02 / ON THE SIDE',['fries','tenders',null]],['03 / SIP SOMETHING',['shake',null]],['04 / A LITTLE EXTRA',[null,'wings','tenders','fries']]];
 const indices=[0,0,0,0];let flavor=getProduct('shake').options[0];
 const current=i=>getProduct(slots[i][1][indices[i]]);
 const plate=f('.fc-plate');
 f('.fc-selectors').innerHTML=slots.map(([label],i)=>`<article class="fc-selector" data-fc-slot="${i}"><small>${label}</small><img alt=""><div class="fc-info"><h3></h3><span class="fc-price"></span><div class="fc-options"></div><div class="fc-arrows"><button type="button" data-fc-step="-1" aria-label="Previous ${label}"><svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.12em;flex-shrink:0"><path d="M20 12H4 M11 5l-7 7 7 7"/></svg></button><span></span><button type="button" data-fc-step="1" aria-label="Next ${label}"><svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.12em;flex-shrink:0"><path d="M4 12h16 M13 5l7 7-7 7"/></svg></button></div></div></article>`).join('');
 plate.innerHTML=slots.map((_,i)=>`<div class="fc-food" data-food="${i}"><img alt=""></div>`).join('');
 function animate(image){if(!reduced&&image.animate){image.getAnimations().forEach(a=>a.cancel());image.animate([{opacity:0,transform:'translateY(18px) scale(.85) rotate(-4deg)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'});}}
 function receipt(){const items=slots.map((_,i)=>current(i)).filter(Boolean);f('.fc-receipt').innerHTML=items.map(p=>`<div class="fc-row"><span>${p.name}${p.id==='shake'?' — '+flavor:''}</span><strong>${money(p.price)}</strong></div>`).join('');f('.fc-total').textContent=money(items.reduce((sum,p)=>sum+p.price,0));f('.fc-count').textContent=String(items.length).padStart(2,'0')+' ITEMS';plate.classList.toggle('has-extra',!!current(3));plate.classList.toggle('only-main',!current(1)&&!current(2)&&!current(3));}
 function update(i,motion=true){const p=current(i),card=f(`[data-fc-slot="${i}"]`),food=f(`[data-food="${i}"]`),c=p?allCategories[p.cat]:{bg:'#ded1b7',fg:'#292015'};card.style.setProperty('--card',c.bg);card.style.setProperty('--ink',c.fg);card.querySelector('h3').textContent=p?p.name:'No thanks.';card.querySelector('.fc-price').textContent=p?money(p.price):'Optional';card.querySelector('.fc-arrows span').textContent=`${indices[i]+1} / ${slots[i][1].length}`;food.hidden=!p;[card.querySelector('img'),food.querySelector('img')].forEach(image=>{image.hidden=!p;if(p){image.src=img(p.img);image.alt=p.name;if(motion)animate(image);}else{image.removeAttribute('src');image.alt='';}});card.querySelector('.fc-options').innerHTML=p&&p.id==='shake'?`<select class="fc-flavor" aria-label="Milkshake flavor">${p.options.map(x=>`<option ${x===flavor?'selected':''}>${x}</option>`).join('')}</select>`:'';receipt();}
 section.addEventListener('click',e=>{const b=e.target.closest('[data-fc-step]');if(!b)return;const i=Number(b.closest('[data-fc-slot]').dataset.fcSlot),n=slots[i][1].length;indices[i]=(indices[i]+Number(b.dataset.fcStep)+n)%n;update(i);});
 section.addEventListener('change',e=>{if(e.target.matches('.fc-flavor')){flavor=e.target.value;receipt();}});
 const stage=f('.fc-stage');if(!reduced&&matchMedia('(pointer:fine)').matches){stage.addEventListener('pointermove',e=>{const b=stage.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;plate.style.transform=`perspective(1000px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`;});stage.addEventListener('pointerleave',()=>plate.style.transform='');}
 f('.fc-add').addEventListener('click',()=>{const button=f('.fc-add');if(button.disabled)return;const items=slots.map((_,i)=>current(i)).filter(Boolean),counts=new Map();items.forEach(p=>{const v=p.id==='shake'?flavor:'',k=p.id+'|'+v;counts.set(k,(counts.get(k)||0)+1);});for(const [k,n] of counts){const [id,v]=k.split('|');if((cart.find(x=>x.id===id&&x.flavor===v)?.qty||0)+n>99){notify('Your tray has reached its quantity limit.');return;}}button.disabled=true;items.forEach(p=>add(p.id,p.id==='shake'?flavor:'',1));notify('Your complete feast is in the tray');button.classList.add('success');button.innerHTML='Complete feast added <svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.12em;flex-shrink:0"><path d="M5 12l4 4L19 6"/></svg>';section.querySelectorAll('.fc-food:not([hidden]) img').forEach((image,i)=>{const rect=image.getBoundingClientRect();setTimeout(()=>flyFood(image.src,rect),i*110);});setTimeout(()=>{button.disabled=false;button.classList.remove('success');button.innerHTML='Add feast to tray <svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-0.12em;flex-shrink:0"><path d="M5 19 19 5 M5 5h14v14"/></svg>';},2200);});
 slots.forEach((_,i)=>update(i,false));
})();

/* INITIALIZE */

showHero(0,false);

renderMenu();

renderCart();

})();

