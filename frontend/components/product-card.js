const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host{
      display:inline-block;
      /* Default CSS variables - can be overridden by page */
      --primary-color: #008080;
      --accent-color: #f7f7f7;
      --like-color: #d84315;
      --text-color-light: #f7f7f7;
      --card-width: 180px;
      --image-height: 160px;
      --border-radius-main: 5px;
      --border-radius-image: 6px;
      --font-family: 'Montserrat', system-ui, -apple-system, 'Segoe UI', Roboto, Arial;
      font-family: var(--font-family);
    }
    .nft-card{
      width:var(--card-width);
      background-color:var(--primary-color);
      border-radius:var(--border-radius-main);
      overflow:hidden;
      box-shadow:0 10px 20px rgba(0,0,0,0.1), 0 6px 6px rgba(0,0,0,0.15);
      color:var(--text-color-light);
      position:relative;
    }
    .nft-image-container{ position:relative; padding:9px; }
    .nft-image{ width:100%; height:var(--image-height); border-radius:var(--border-radius-image); object-fit:cover; display:block }
    .like-button{ position:absolute; top:26px; right:26px; background:var(--accent-color); border-radius:50%; width:30px; height:30px; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 2px 5px rgba(0,0,0,0.2); font-size:1.2em; color:var(--like-color); transition:transform .15s ease, box-shadow .15s ease; }
    .like-button:focus{ outline:2px solid rgba(255,255,255,0.15); outline-offset:2px }
    .like-button.liked{ transform:scale(1.06); box-shadow:0 6px 12px rgba(0,0,0,0.2); }
    .nft-details{ padding:4px 6px 6px; }
    /* reduce vertical gap between label, price, time */
    .nft-details > * { margin: 2px 0; }
    .label{ font-size:0.7em; font-weight:600; margin:2px 0; opacity:0.9 }
    .price{ font-size:1em; font-weight:700; margin:2px 0; display:flex; align-items:baseline }
    .currency{ font-size:0.6em; font-weight:600; margin-left:6px; opacity:0.9 }
    .time-left{ font-size:0.6em; font-weight:400; margin:2px 0; opacity:0.8 }
    a.details{ display:inline-block; margin-top:10px; background:rgba(255,255,255,0.08); color:inherit; padding:5px 12px; border-radius:8px; text-decoration:none; font-weight:600 }
  </style>
  <div class="nft-card">
    <div class="nft-image-container">
      <img class="nft-image" part="image" />
      <div class="like-button" part="like" role="button" tabindex="0" aria-label="Like">❤️</div>
    </div>
    <div class="nft-details">
      <p class="label" part="label"></p>
      <p class="price" part="price"><span class="price-value"></span><span class="currency"></span></p>
      <p class="time-left" part="time"></p>
      <a class="details" part="details" href="#">Chi tiết</a>
    </div>
  </div>
`;

class ProductCard extends HTMLElement {
  static get observedAttributes(){ return ['image','price','currency','time','label']; }
  constructor(){
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
  connectedCallback(){
    this._update();
    const like = this.shadowRoot.querySelector('.like-button');
    like.addEventListener('click', ()=>{ like.classList.toggle('liked'); });
  }
  attributeChangedCallback(){ this._update(); }
  _update(){
    const img = this.shadowRoot.querySelector('.nft-image');
    const label = this.shadowRoot.querySelector('.label');
    const priceVal = this.shadowRoot.querySelector('.price-value');
    const currency = this.shadowRoot.querySelector('.currency');
    const time = this.shadowRoot.querySelector('.time-left');

    const image = this.getAttribute('image') || '';
    const lbl = this.getAttribute('label') || '';
    const p = this.getAttribute('price') || '';
    const c = this.getAttribute('currency') || '';
    const t = this.getAttribute('time') || '';

    if(image) img.src = image; else img.removeAttribute('src');
    label.textContent = lbl;
    priceVal.textContent = p;
    currency.textContent = c ? c : '';
    time.textContent = t;
  }
}

customElements.define('product-card', ProductCard);

export default ProductCard;
