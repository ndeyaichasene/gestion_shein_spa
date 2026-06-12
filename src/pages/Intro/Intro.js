const Intro = () => `
   <!-- HERO -->
    <section class="hero">
        <img src="public/images/background.png" alt="Summer Edit" class="hero-bg">
        <div class="hero-overlay"></div>
        <div class="hero-content">
            <span class="badge">OFFRE LIMITÉE</span>
            <h1>SUMMER EDIT :<br><em>Jusqu'à -50%</em></h1>
            <p>Découvrez notre nouvelle collection estivale aux coupes audacieuses et matières naturelles pour un style sans compromis.</p>
            <div class="hero-actions">
                <a href="#" class="btn btn-femme">SHOPPER FEMME</a>
                <a href="#" class="btn btn-homme">SHOPPER HOMME</a>
            </div>
        </div>
    </section>

    <!-- CATALOGUE -->
    <section class="catalogue">
        <div class="container">
            <div class="catalogue-header">
                <div><div class="eyebrow">CATALOGUES</div><h2 class="catalogue-title font-serif">Nouveautés de la semaine</h2></div>
                <div class="sort">Trier par: <strong>Les plus récents ⌄</strong></div>
            </div>
            <div class="catalogue-grid">
                <aside class="sidebar">
                    <div class="sidebar-section"><h3>CATÉGORIES</h3><ul class="categories"><li><span>Robes</span><span>(124)</span></li><li><span>Hauts</span><span>(86)</span></li><li><span>Pantalons</span><span>(52)</span></li><li><span>Accessoires</span><span>(210)</span></li></ul></div>
                    <div class="sidebar-section"><h3>TAILLE</h3><div class="sizes"><button class="size-btn">XS</button><button class="size-btn active">S</button><button class="size-btn">M</button><button class="size-btn">L</button><button class="size-btn">XL</button></div></div>
                    <div class="sidebar-section"><h3>COULEUR</h3><div class="colors"><button class="color-btn c-black active"></button><button class="color-btn c-white"></button><button class="color-btn c-blue"></button><button class="color-btn c-red"></button><button class="color-btn c-green"></button></div></div>
                    <div class="sidebar-section"><h3>PRIX</h3><input type="range" min="0" max="500" value="350" class="price-range"><div class="price-labels"><span>0€</span><span>500€</span></div></div>
                </aside>
                <div>
                    <div class="products">
                        <article class="product"><div class="product-media"><img src="public/images/manteau1.png" alt=""><span class="product-badge">NEW</span></div><div class="product-info"><h3 class="product-title">MANTEAU MINIMALISTE BEIGE</h3><p class="product-desc">Laine Mélangée Premium</p><div class="product-price">129.00€</div></div></article>
                        <article class="product"><div class="product-media"><img src="public/images/bgc.webp" alt=""></div><div class="product-info"><h3 class="product-title">ROBE FLUIDE AZUR</h3><p class="product-desc">Soie Organique</p><div class="product-price">89.50€</div></div></article>
                        <article class="product"><div class="product-media"><img src="public/images/prada.jpg" alt=""><span class="product-badge sale">-30%</span></div><div class="product-info"><h3 class="product-title">SAC À MAIN STRUCTURÉ</h3><p class="product-desc">Cuir de Toscane</p><div class="product-price">145.00€ <span class="old">210.00€</span></div></div></article>
                        <article class="product"><div class="product-media"><img src="public/images/sombre.jpg" alt=""></div><div class="product-info"><h3 class="product-title">PULL CACHEMIRE NUIT</h3><p class="product-desc">Collection Essentials</p><div class="product-price">95.00€</div></div></article>
                        <article class="product"><div class="product-media"><img src="public/images/fondVeste.jpg" alt=""></div><div class="product-info"><h3 class="product-title">CHEMISE POPELINE BLANCHE</h3><p class="product-desc">Coton Égyptien</p><div class="product-price">65.00€</div></div></article>
                        <article class="product"><div class="product-media"><img src="public/images/mode_moderne.png" alt=""></div><div class="product-info"><h3 class="product-title">JEAN WIDE-LEG DENIM</h3><p class="product-desc">Vintage Wash</p><div class="product-price">79.00€</div></div></article>
                    </div>
                    <div class="pagination"><button class="page-btn">‹</button><button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn pink">3</button><button class="page-btn">›</button></div>
                </div>
            </div>
        </div>
    </section>

    <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <h3>TRENDYWEAR</h3>
                    <p>Votre destination mode pour une garde-robe sophistiquée et accessible.</p>
                    <div class="socials">
                        <a href="#" aria-label="Instagram">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
                        </a>
                        <a href="#" aria-label="Facebook">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                        </a>
                        <a href="#" aria-label="Pinterest">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M9.5 8.5c1.5-1 4-1.5 5.5.5 1 1.5.5 4-1.5 5-1 .5-1.5 0-1.5 0s.5-2-.5-3-3 1-2 4"/></svg>
                        </a>
                    </div>
                </div>

                <div class="footer-col">
                    <h4>SERVICE CLIENT</h4>
                    <ul>
                        <li><a href="#">Livraison</a></li>
                        <li><a href="#">Retours & Échanges</a></li>
                        <li><a href="#">Guide des Tailles</a></li>
                        <li><a href="#">Contactez-nous</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4>À PROPOS</h4>
                    <ul>
                        <li><a href="#">Notre Histoire</a></li>
                        <li><a href="#">Engagement Durable</a></li>
                        <li><a href="#">Carrières</a></li>
                        <li><a href="#">Presse</a></li>
                    </ul>
                </div>

                <div class="footer-col newsletter">
                    <h4>NEWSLETTER</h4>
                    <p>Inscrivez-vous pour recevoir nos offres exclusives</p>
                    <form class="newsletter-form" onsubmit="event.preventDefault(); alert('Merci pour votre inscription !')">
                        <input type="email" placeholder="Votre email" required>
                        <button type="submit">OK</button>
                    </form>
                </div>
            </div>

            <div class="footer-bottom">
                <p>© 2025 TRENDYWEAR. Tous droits réservés.</p>
                <div class="links">
                    <a href="#">Confidentialité</a>
                    <a href="#">CGV</a>
                    <a href="#">Cookies</a>
                </div>
            </div>
        </div>
    </footer>


`;
 // Size selector
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Color selector
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Wishlist toggle
        document.querySelectorAll('.wish-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const svg = btn.querySelector('svg');
                btn.classList.toggle('active');
                if (btn.classList.contains('active')) {
                    svg.setAttribute('fill', 'currentColor');
                } else {
                    svg.setAttribute('fill', 'none');
                }
            });
        });
   
(function(){document.addEventListener("click",function(e){var a=e.target.closest("[data-product-id]");if(!a)return;e.preventDefault();var pid=a.getAttribute("data-product-id");if(pid)parent.postMessage({type:"ecto-artifact-link-click",productId:pid},"*")})})();

Intro.afterRender = () => {
    const btn = document.getElementById('goToLogin');
    if (btn) {
        btn.addEventListener('click', () => {
            window.location.hash = '/Connexion';
        });
    }
};

export default Intro;

