import { navigate } from '../../router.js';
const Admin = () => `
    <!-- SECTION ADMIN -->
        <section id="admin" class="hidden">

            <h1 class="admin-title">Gestion Administrative</h1>
            <p class="admin-subtitle">Bienvenue, Admin. Voici l'état actuel de votre inventaire.</p>

            <!-- Stats -->
            <div class="stats-grid">
                <div class="stat-card pink-bg">
                    <div class="stat-label">Ventes du mois</div>
                    <div class="stat-value">€42,850.00</div>
                    <div class="stat-trend">
                        <i class="fa fa-arrow-trend-up"></i> +12.5% vs mois dernier
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">Nouveaux clients</div>
                    <div class="stat-value">1,284</div>
                    <div class="stat-badge">+12</div>
                </div>
                <div class="stat-card gray-bg">
                    <div class="stat-label">Stock alerte</div>
                    <div class="stat-value red">12</div>
                    <i class="fa fa-box-archive stat-icon"></i>
                </div>
            </div>

            <!-- Table -->
            <div class="table-wrapper">
                <div class="table-header">
                    <span>Image</span>
                    <span>Nom du produit</span>
                    <span>Prix</span>
                    <span>Stock</span>
                    <span style="display:flex;align-items:center;gap:10px;">
                        Actions
                        <button class="btn-add" onclick="ajouterProduit()">+</button>
                    </span>
                </div>

                <div id="produits-liste">
                    <!-- Ligne 1 -->
                    <div class="table-row">
                        <div class="product-img-placeholder"><i class="fa fa-shirt"></i></div>
                        <div>
                            <div class="product-name">Manteau en Laine Cachemire</div>
                            <div class="product-id">ID: #TW-2024-001</div>
                        </div>
                        <div class="product-price">€349.00</div>
                        <div><span class="stock-badge stock-ok">45 UNITÉS</span></div>
                        <div class="action-btns">
                            <button class="btn-edit" title="Modifier"><i class="fa fa-pen"></i></button>
                            <button class="btn-delete" title="Supprimer"><i class="fa fa-trash"></i></button>
                        </div>
                    </div>

                    <!-- Ligne 2 -->
                    <div class="table-row">
                        <div class="product-img-placeholder"><i class="fa fa-vest"></i></div>
                        <div>
                            <div class="product-name">Robe Midi en Soie Émeraude</div>
                            <div class="product-id">ID: #TW-2024-002</div>
                        </div>
                        <div class="product-price">€189.00</div>
                        <div><span class="stock-badge stock-low">8 UNITÉS</span></div>
                        <div class="action-btns">
                            <button class="btn-edit" title="Modifier"><i class="fa fa-pen"></i></button>
                            <button class="btn-delete" title="Supprimer"><i class="fa fa-trash"></i></button>
                        </div>
                    </div>

                    <!-- Ligne 3 -->
                    <div class="table-row">
                        <div class="product-img-placeholder"><i class="fa fa-person"></i></div>
                        <div>
                            <div class="product-name">Blouson Perfecto Cuir Grainé</div>
                            <div class="product-id">ID: #TW-2024-003</div>
                        </div>
                        <div class="product-price">€495.00</div>
                        <div><span class="stock-badge stock-ok">12 UNITÉS</span></div>
                        <div class="action-btns">
                            <button class="btn-edit" title="Modifier"><i class="fa fa-pen"></i></button>
                            <button class="btn-delete" title="Supprimer"><i class="fa fa-trash"></i></button>
                        </div>

                    </div>

                    <!-- Ligne 4 -->
                    <div class="table-row">
                        <div class="product-img-placeholder"><i class="fa fa-person"></i></div>
                        <div>
                            <div class="product-name">Blouson Perfecto Cuir Grainé</div>
                            <div class="product-id">ID: #TW-2024-003</div>
                        </div>
                        <div class="product-price">€495.00</div>
                        <div><span class="stock-badge stock-ok">12 UNITÉS</span></div>
                        <div class="action-btns">
                            <button class="btn-edit" title="Modifier"><i class="fa fa-pen"></i></button>
                            <button class="btn-delete" title="Supprimer"><i class="fa fa-trash"></i></button>
                        </div>

                    </div>
                    <!-- Ligne 3 -->
                    <div class="table-row">
                        <div class="product-img-placeholder"><i class="fa fa-person"></i></div>
                        <div>
                            <div class="product-name">Blouson Perfecto Cuir Grainé</div>
                            <div class="product-id">ID: #TW-2024-003</div>
                        </div>
                        <div class="product-price">€495.00</div>
                        <div><span class="stock-badge stock-ok">12 UNITÉS</span></div>
                        <div class="action-btns">
                            <button class="btn-edit" title="Modifier"><i class="fa fa-pen"></i></button>
                            <button class="btn-delete" title="Supprimer"><i class="fa fa-trash"></i></button>
                        </div>

                    </div>
                    <!-- Ligne 3 -->
                    <div class="table-row">
                        <div class="product-img-placeholder"><i class="fa fa-person"></i></div>
                        <div>
                            <div class="product-name">Blouson Perfecto Cuir Grainé</div>
                            <div class="product-id">ID: #TW-2024-003</div>
                        </div>
                        <div class="product-price">€495.00</div>
                        <div><span class="stock-badge stock-ok">12 UNITÉS</span></div>
                        <div class="action-btns">
                            <button class="btn-edit" title="Modifier"><i class="fa fa-pen"></i></button>
                            <button class="btn-delete" title="Supprimer"><i class="fa fa-trash"></i></button>
                        </div>

                    </div>
                </div>

                <!-- Pagination -->
                <div class="pagination">
                    <span class="pagination-info">Affichage de 1–3 sur 156 produits</span>
                    <div class="pagination-btns">
                        <button class="page-arrow">&#8249;</button>
                        <button class="page-btn active">1</button>
                        <button class="page-btn">2</button>
                        <button class="page-btn">3</button>
                        <button class="page-arrow">&#8250;</button>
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
Admin.afterRender = () => {
    const ajouterProduit = () => {
        alert('Fonction d\'ajout de produit à implémenter');
    };

    const editButtons = document.querySelectorAll('.btn-edit');
    editButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Fonction de modification de produit à implémenter');
        });
    });

    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Fonction de suppression de produit à implémenter');
        }); 
    });
    
};