// Recommendation grid using existing <product-card> component
// This file renders a wide grid area (width:2460px; height:1241px) filled with <product-card> items.
import './product-card.js';

const tpl = document.createElement('template');
tpl.innerHTML = `
  <style>
    :host{ --gap:20px; --card-min:160px; --card-max:220px; display:block }
    /* make wrapper fluid but preserve a wide max width */
    .wrap{ width:100%; max-width:2460px; margin:0 auto; box-sizing:border-box; padding:12px }

    /* responsive grid: auto-fit will fill available space with minmax cards */
    .grid{
      display:grid;
      grid-template-columns: repeat(auto-fit, minmax(var(--card-min), var(--card-max)));
      gap:var(--gap);
      align-items:start;
      justify-items:center;
    }

    /* ensure product-card scales nicely (it sets its own width via CSS var) */
    product-card{ width:100%; max-width:var(--card-max); display:block }

    /* breakpoints to adjust card min/max for small screens */
    @media (max-width:1400px){ :host{ --card-min:150px; --card-max:200px } }
    @media (max-width:900px){ :host{ --card-min:140px; --card-max:180px } }
    @media (max-width:600px){ :host{ --card-min:120px; --card-max:160px; --gap:12px } }
  </style>
  <div class="wrap">
    <div class="grid" part="grid"></div>
  </div>
`;

class RecommendGrid extends HTMLElement{
  constructor(){
    super();
    this.attachShadow({mode:'open'});
    this.shadowRoot.appendChild(tpl.content.cloneNode(true));
    this._items = [];
  }
  static get observedAttributes(){ return ['items']; }
  attributeChangedCallback(name, oldV, newV){
    if(name === 'items' && newV !== oldV){
      try{
        const parsed = JSON.parse(newV);
        if(Array.isArray(parsed)) this.items = parsed;
      }catch(e){
        // ignore malformed JSON
        // console.warn('recommend-grid: invalid JSON in items attribute', e);
      }
    }
  }
  connectedCallback(){
    if(!this.hasAttribute('role')) this.setAttribute('role','list');
    if(this._items.length === 0){
      this._items = Array.from({length:24}).map((_,i)=>({
        image: 'https://via.placeholder.com/400x400?text=Item+'+(i+1),
        price: (i%3===0?1000000: (i%3===1?500000:10000)),
        timeLeft: '1D, 5H LEFT',
        label: 'Sản phẩm '+(i+1)
      }));
    }
    this.render();
  }
  set items(arr){ this._items = arr; this.render(); }
  get items(){ return this._items; }
  // programmatic helper to set items (alias)
  setItems(arr){ this.items = Array.isArray(arr)? arr.slice() : [] }
  // get list of current item values (copies)
  getValues(){ return this._items.map(i=> Object.assign({}, i)); }
  render(){
    const grid = this.shadowRoot.querySelector('.grid');
    if(!grid) return;
    grid.innerHTML = '';
    this._items.forEach(item=>{
      const pc = document.createElement('product-card');
      pc.setAttribute('image', item.image);
      pc.setAttribute('price', item.price.toString());
      pc.setAttribute('currency', 'vnd');
      pc.setAttribute('time', item.timeLeft);
      pc.setAttribute('label', item.label || '');
      grid.appendChild(pc);
    });
  }
}

customElements.define('recommend-grid', RecommendGrid);

export default RecommendGrid;
