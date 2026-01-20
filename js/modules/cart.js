
let cart=JSON.parse(localStorage.cart||'[]');

export function addToCart(p){
 cart.push(p);
 localStorage.cart=JSON.stringify(cart);
 alert('Добавлено');
 renderCart();
}

export function renderCart(){
 const el=document.getElementById('cart');
 const total=document.getElementById('total');
 if(!el)return;
 el.innerHTML='';
 let sum=0;
 cart.forEach(p=>{
  el.innerHTML+=`<div>${p.name} ${p.price} ₽</div>`;
  sum+=p.price;
 });
 if(total)total.textContent=sum;
}
