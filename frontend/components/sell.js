// Web Component: <auction-seller-form>
// Implements layout and styles based on provided Figma-like CSS and attached image.
// Usage: import this module and add <auction-seller-form></auction-seller-form> to a page.

const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host{ display:block; box-sizing:border-box; --teal:#02857D; --light:#FAF6F5; --muted: rgba(2,133,125,0.5); --accent:#A3D1C6 }
    .stage{ display:flex; flex-direction:column; align-items:center; gap:30px; width:100%; padding:20px }
    .container{ display:flex; flex-direction:row; gap:25px; width:100%; max-width:1473px; height:auto }
    .panel{ border-radius:34px; background:var(--teal); padding:16px; box-sizing:border-box; display:flex; width:100% }
    .left{ display:flex; flex-direction:column; gap:20px; flex:1; min-width:280px }
    .card{ background:var(--light); border-radius:21px; padding:25px; display:flex; flex-direction:column; align-items:center; gap:20px; box-sizing:border-box }
    .big-image-row{ display:flex; justify-content:center; align-items:center; width:100%; max-width:698px }
    .big-image{ width:100%; max-width:475.5px; aspect-ratio:1/1; background:var(--accent); border-radius:66px; display:flex; align-items:center; justify-content:center; cursor:pointer; background-size:cover; background-position:center }
    .big-image.has-image{ background-color:transparent }
    .big-image .plus{ width:46%; height:36%; max-width:200px; max-height:170px; background:var(--light); border-radius:18px; display:flex; align-items:center; justify-content:center; font-size:72px; font-weight:800; color:var(--teal); pointer-events:none; box-shadow: 0 4px 0 rgba(0,0,0,0.04), inset 0 -1px 0 rgba(255,255,255,0.35) }
    .divider{ width:100%; height:0; border-top:3px solid rgba(86,149,197,0.5); }
    .thumb-row{ display:flex; gap:12px; width:100%; justify-content:center; flex-wrap:wrap }
    .thumb{ width:22%; min-width:80px; max-width:167px; aspect-ratio:1/1; background:var(--accent); border-radius:30px; display:flex; align-items:center; justify-content:center; cursor:pointer; background-size:cover; background-position:center }
    .thumb.has-image{ background-color:transparent }
    .thumb .plus-small{ width:64px; height:64px; background:var(--light); border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:36px; font-weight:800; color:var(--teal); pointer-events:none; box-shadow: 0 3px 0 rgba(0,0,0,0.04) }
    .desc-box{ width:100%; max-width:748px; background:var(--light); border-radius:27px; padding:18px; box-sizing:border-box; display:flex; flex-direction:column; gap:10px; border:3px solid var(--teal) }
    .desc-title{ font-family: 'Chivo Mono', monospace; font-weight:700; font-size:20px; color:var(--teal) }
    .desc-text{ font-family: 'Chivo', sans-serif; color:var(--muted); font-size:16px; line-height:22px }
    textarea.desc-input{ width:100%; min-height:110px; resize:vertical; border-radius:18px; padding:12px 14px; box-sizing:border-box; font-family:'Chivo', sans-serif; font-size:15px; color:var(--teal); background:transparent; border:2px solid rgba(2,133,125,0.08); outline:none }
    textarea.desc-input::placeholder{ color:rgba(2,133,125,0.35) }

    /* Right column */
    .right{ display:flex; flex-direction:column; gap:20px; flex:1; min-width:260px }
    .form-card{ background:var(--light); border-radius:25px; padding:18px; display:flex; flex-direction:column; gap:12px; box-sizing:border-box }
    .label{ font-family:'Chivo Mono', monospace; font-weight:700; font-size:18px; color:var(--teal) }
    .input-border{ box-sizing:border-box; display:flex; align-items:center; padding:12px 18px; border:3px solid var(--teal); border-radius:29px; width:100%; min-height:48px }
    input[type="text"], input[type="number"], input[type="datetime-local"]{ background:transparent; border:0; outline:none; width:100%; font-family:'Chivo Mono', monospace; font-size:16px; color:var(--muted) }
    input::placeholder{ color:rgba(2,133,125,0.35) }
    .row{ display:flex; gap:10px; align-items:center }
    .two-cols{ display:flex; gap:10px; flex:1 }
    .pill{ display:flex; align-items:center; justify-content:center; width:41px; height:41px; background:var(--teal); border-radius:48px; color:var(--light); flex-shrink:0 }
    .confirm{ background:var(--teal); color:var(--light); border-radius:29px; padding:16px; text-align:center; font-weight:700; font-family:'Chivo Mono', monospace; cursor:pointer }

    /* Responsive behavior */
    @media (max-width:1100px){
      .container{ flex-direction:column; max-width:960px }
      .panel{ padding:12px }
      .desc-box{ padding:18px }
      .form-card{ padding:14px }
    }
    @media (max-width:600px){
      .thumb{ width:45%; }
      .big-image .plus{ font-size:36px }
    }
  </style>

  <div class="stage">
    <div class="container">
      <div class="panel left">
        <div class="card">
          <div class="big-image-row">
            <div class="big-image" id="bigImage" role="button" aria-label="Tải ảnh chính">
              <div class="plus">+</div>
            </div>
            <input id="mainFile" type="file" accept="image/*" style="display:none" />
          </div>

          <div class="divider" role="separator"></div>

          <div class="thumb-row">
            <div class="thumb" data-index="0"><div class="plus-small">+</div></div>
            <div class="thumb" data-index="1"><div class="plus-small">+</div></div>
            <div class="thumb" data-index="2"><div class="plus-small">+</div></div>
            <div class="thumb" data-index="3"><div class="plus-small">+</div></div>
            <input id="thumbFile0" type="file" accept="image/*" style="display:none" />
            <input id="thumbFile1" type="file" accept="image/*" style="display:none" />
            <input id="thumbFile2" type="file" accept="image/*" style="display:none" />
            <input id="thumbFile3" type="file" accept="image/*" style="display:none" />
          </div>

          <div class="desc-box">
            <div class="desc-title">Mô tả tài sản:</div>
            <textarea class="desc-input" name="description" placeholder="Mô tả chi tiết tài sản...">100% mới và chất lượng cao. Chất liệu: sang trọng mềm mại và bông pp. Màu sắc: Như hình ảnh hiển thị. Kích thước: 12 * 10.5cm. Đóng gói: 1 mảnh trong một túi opp.</textarea>
          </div>
        </div>
      </div>

      <div class="panel right">
        <div style="width:100%">
          <form class="form-card" id="sellerForm">
            <label class="label">Tên đồ vật:</label>
            <div class="input-border"><input type="text" name="name" placeholder="Ví dụ: VibeCart — Bộ sưu tập giới hạn 2025" /></div>

            <label class="label">Người có tài sản:</label>
            <div class="input-border"><input type="text" name="owner" placeholder="Ví dụ: Huỳnh Quang Thịnh (Chủ sở hữu)" /></div>

            <label class="label">Mã tài sản:</label>
            <div class="input-border"><input type="text" name="code" placeholder="Ví dụ: VC-2025-001" /></div>

            <label class="label">Địa điểm bán:</label>
            <div class="input-border"><input type="text" name="location" placeholder="Ví dụ: Khu B - Đại học Quốc gia Hà Nội" /></div>

            <label class="label">Thời gian bán:</label>
            <div class="row two-cols">
              <div class="input-border" style="flex:1"><input type="datetime-local" name="startAt" aria-label="Thời gian bắt đầu" title="Thời gian bắt đầu" /></div>
              <div class="input-border" style="flex:1"><input type="datetime-local" name="endAt" aria-label="Thời gian kết thúc" title="Thời gian kết thúc" /></div>
            </div>

            <label class="label">Giá khởi điểm:</label>
            <div class="input-border"><input type="number" name="startPrice" placeholder="Ví dụ: 500000 (VND) — nhập số nguyên" /></div>

            <label class="label">Bước giá:</label>
            <div class="input-border"><input type="number" name="stepPrice" placeholder="Ví dụ: 50000 (VND) — bước giá tối thiểu" /></div>

            <label class="label">Thời gian đấu giá:</label>
            <div class="row two-cols">
              <div class="input-border" style="flex:1"><input type="datetime-local" name="auctionStart" aria-label="Thời gian đấu giá bắt đầu" title="Thời gian đấu giá bắt đầu" /></div>
              <div class="input-border" style="flex:1"><input type="datetime-local" name="auctionEnd" aria-label="Thời gian đấu giá kết thúc" title="Thời gian đấu giá kết thúc" /></div>
            </div>

            <div style="height:10px"></div>

            <div class="confirm" id="confirmBtn">Xác nhận</div>
          </form>
        </div>
      </div>
    </div>
  </div>
`;

class AuctionSellerForm extends HTMLElement{
  constructor(){
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }
  connectedCallback(){
    const btn = this.shadowRoot.getElementById('confirmBtn');
    const form = this.shadowRoot.getElementById('sellerForm');

    // File upload handling for main image
    this._mainFile = null;
    this._thumbFiles = [null, null, null, null];

    const bigImage = this.shadowRoot.getElementById('bigImage');
    const mainInput = this.shadowRoot.getElementById('mainFile');
    if(bigImage && mainInput){
      bigImage.addEventListener('click', ()=> mainInput.click());
      mainInput.addEventListener('change', (ev)=>{
        const f = ev.target.files && ev.target.files[0];
        if(f){
          this._mainFile = f;
          const url = URL.createObjectURL(f);
          bigImage.style.backgroundImage = `url(${url})`;
          bigImage.classList.add('has-image');
        }
      });
    }

    // Thumbnails
    const thumbEls = Array.from(this.shadowRoot.querySelectorAll('.thumb'));
    thumbEls.forEach((thumb)=>{
      const idx = Number(thumb.dataset.index);
      const input = this.shadowRoot.getElementById(`thumbFile${idx}`);
      if(input){
        thumb.addEventListener('click', ()=> input.click());
        input.addEventListener('change', (ev)=>{
          const f = ev.target.files && ev.target.files[0];
          if(f){
            this._thumbFiles[idx] = f;
            const url = URL.createObjectURL(f);
            thumb.style.backgroundImage = `url(${url})`;
            thumb.classList.add('has-image');
          }
        });
      }
    });

    if(btn && form){
      btn.addEventListener('click', (e)=>{
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        // Include description from left column textarea
        const descEl = this.shadowRoot.querySelector('textarea.desc-input');
        if(descEl) data.description = descEl.value;
        // Include files in detail (File objects)
        data._files = { main: this._mainFile, thumbs: this._thumbFiles.filter(Boolean) };
        // Convert numeric fields
        if(data.startPrice) data.startPrice = Number(data.startPrice);
        if(data.stepPrice) data.stepPrice = Number(data.stepPrice);
        this.dispatchEvent(new CustomEvent('confirm', { detail: data, bubbles:true, composed:true }));
      });
    }
  }
}

customElements.define('auction-seller-form', AuctionSellerForm);

export default AuctionSellerForm;
