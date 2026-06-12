import { navigate } from '../../router.js';
const Connexion = () => `
<!-- SECTION CONNEXION -->
        <section class="main" id="connexion">
            <div class="image-cha">
                <img src="publics/images/manteau1.png" alt="fashion">
                <div class="quote">
                    "La mode n'est pas seulement quelque chose qui existe dans les robes."
                </div>
            </div>
            <div class="login-cha">
                <h1>TRENDYWEAR</h1>
                <h2>Bienvenue</h2>

                <label>E-MAIL</label>
                <input type="email" id="loginEmail" placeholder="votre@email.com">

                <label>MOT DE PASSE</label>
                <div class="password-box">
                    <input type="password" id="loginPassword" placeholder="*****">
                    <i class="fa fa-eye" id="toggleLoginPw"></i>
                </div>


                <button onclick="connexion()">Se connecter</button>

                <p class="signup">
                    Nouveau chez Trendywear ?
                    <a href="javascript:void(0)" id="goInscription"><span>CRÉER UN COMPTE</span></a>
                </p>
            </div>
        </section>
`;
Connexion.afterRender = () => {
    const togglePw = document.getElementById('toggleLoginPw');
    const pwInput = document.getElementById('loginPassword');
    if (togglePw && pwInput) {
        togglePw.addEventListener('click', () => {
            const type = pwInput.getAttribute('type') === 'password' ? 'text' : 'password';
            pwInput.setAttribute('type', type);
            togglePw.classList.toggle('fa-eye-slash');
        });
    }

    const goInscription = document.getElementById('goInscription');
    if (goInscription) {
        goInscription.addEventListener('click', () => {
            window.location.hash = '/inscription';
        });
    }
};

export default Connexion;