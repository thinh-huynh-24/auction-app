// Web Component: <app-header>
// Converted from a plain HTML navbar. Emits 'search' (detail: {query}) on Enter
// and 'cta' when the Get Start button is clicked.
const template = document.createElement('template');
template.innerHTML = `
	<style>
		:host{ display:block; font-family: 'Montserrat', sans-serif }
		:root{
			--primary-teal: #007c77;
			--primary-blue: #0055ff;
			--text-color: #007c77;
			--white: #ffffff;
			--bg-color: #f9f9f9;
		}
		.navbar{
			display:flex;
			align-items:center;
			justify-content:space-between;
			background-color:var(--white);
			padding:15px 40px;
			box-shadow:0 2px 10px rgba(0,0,0,0.05);
			box-sizing:border-box;
		}
		.logo-section{ display:flex; align-items:center; gap:10px; cursor:pointer }
		.logo-icon{ width:30px; height:30px; background:var(--primary-teal); border-radius:50% }
		.logo-text{ font-size:24px; font-weight:800; color:#007c77; text-transform:uppercase; letter-spacing:0.5px }
		.search-container{ flex:1; display:flex; justify-content:center; }
		.search-box{ width:100%; max-width:400px; background:var(--primary-teal); border-radius:50px; display:flex; align-items:center; padding:10px 20px;  background: #007c77 }
		.search-icon{ display:flex; margin-right:10px; fill: var(--white) }
		.search-input{ background:transparent; border:none; outline:none; color:var(--white); font-size:16px; width:100%; font-weight:500 }
		.search-input::placeholder{ color:rgba(255,255,255,0.9) }
		.nav-actions{ display:flex; align-items:center; gap:30px }
		.nav-link{ text-decoration:none; color:var(--text-color); font-weight:700; font-size:16px }
		.cta-button{  background:var(--primary-teal); color:var(--white); border:none; padding:12px 30px; border-radius:50px; font-weight:700; font-size:14px; text-transform:uppercase; cursor:pointer; display:flex; align-items:center; gap:8px }
		.cta-button:hover{ transform:translateY(-2px); box-shadow:0 4px 12px rgba(0,85,255,0.3) }
		@media (max-width:900px){
			.navbar{ flex-direction:column; gap:20px }
			.nav-actions{ width:100%; justify-content:space-between }
			.search-box{ max-width:100% }
		}
	</style>

	<header class="navbar">
		<div class="logo-section">
			<div class="logo-icon" part="logo-icon"></div>
			<span class="logo-text"><slot name="brand">LOGO</slot></span>
		</div>

		<div class="search-container">
			<div class="search-box">
				<div class="search-icon" aria-hidden>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
				</div>
				<input class="search-input" type="text" placeholder="Search" part="search" aria-label="search">
			</div>
		</div>

		<div class="nav-actions">
			<a href="#" class="nav-link" part="link">Home</a>
			<a href="#" class="nav-link" part="link">Product</a>
			<a href="#" class="nav-link" part="link">Contact</a>
			<button class="cta-button" part="cta">Get Start <span>&gt;</span></button>
		</div>
	</header>
`;

class AppHeader extends HTMLElement {
	constructor(){
		super();
		this.attachShadow({ mode: 'open' });
		this.shadowRoot.appendChild(template.content.cloneNode(true));
	}

	connectedCallback(){
		const input = this.shadowRoot.querySelector('.search-input');
		const cta = this.shadowRoot.querySelector('.cta-button');

		if(input){
			input.addEventListener('keydown', (e) => {
				if(e.key === 'Enter'){
					this.dispatchEvent(new CustomEvent('search', { detail: { query: input.value }, bubbles: true, composed: true }));
				}
			});
		}

		if(cta){
			cta.addEventListener('click', () => {
				this.dispatchEvent(new CustomEvent('cta', { bubbles: true, composed: true }));
			});
		}
	}
}

customElements.define('app-header', AppHeader);

export default AppHeader;

