
import { products } from './modules/products.js';
import { addToCart, renderCart } from './modules/cart.js';

const hits = document.getElementById('hits');
const catalog = document.getElementById('catalog');

function card(p){
  const d=document.createElement('div');
  d.className='card';
  d.innerHTML=`<h3>${p.name}</h3><p>${p.price} ₽</p><button>В корзину</button>`;
  d.querySelector('button').onclick=()=>addToCart(p);
  return d;
}

if(hits){
 products.filter(p=>p.popular).forEach(p=>hits.append(card(p)));
}
if(catalog){
 products.forEach(p=>catalog.append(card(p)));
}

renderCart();

document.querySelector('[data-theme]')?.addEventListener('click',()=>{
 document.body.classList.toggle('dark');
 localStorage.theme=document.body.classList.contains('dark');
});
if(localStorage.theme==="true")document.body.classList.add('dark');
