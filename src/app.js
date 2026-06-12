import { initRouter } from './router.js';
initRouter();


document.addEventListener("DOMContentLoaded", () => {

    const connexion = document.getElementById("connexion");
    const inscription = document.getElementById("inscription");
    const admin = document.getElementById("admin");
    const userDashboard = document.getElementById("userDashboard");

    const goInscription = document.getElementById("goInscription");
    const goConnexion = document.getElementById("goConnexion");

    if (!connexion || !inscription) {
        console.error("HTML manquant");
        return;
    }

    goInscription?.addEventListener("click", (e) => {
        e.preventDefault();
        connexion.classList.add("hidden");
        inscription.classList.remove("hidden");
    });

    goConnexion?.addEventListener("click", (e) => {
        e.preventDefault();
        inscription.classList.add("hidden");
        connexion.classList.remove("hidden");
    });

    
    const toggle = (btnId, inputId) => {
        const btn = document.getElementById(btnId);
        const input = document.getElementById(inputId);

        if (!btn || !input) return;

        btn.addEventListener("click", () => {
            input.type = input.type === "password" ? "text" : "password";
        });
    };

    toggle("toggleLoginPw", "loginPassword");
    toggle("toggleRegisterPw", "password");
});



async function login() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
        const res = await fetch("http://localhost:3000/utilisateurs");
        const users = await res.json();

        console.log("UTILISATEURS:", users);

        const user = users.find(u =>
            u.email === email && u.motDePasse === password
        );

        if (!user) {
            alert("Login incorrect");
            return;
        }

        document.getElementById("connexion").classList.add("hidden");
        document.getElementById("inscription").classList.add("hidden");
        document.getElementById("admin").classList.add("hidden");
        document.getElementById("userDashboard").classList.add("hidden");

        if (user.role === "admin") {
            document.getElementById("admin").classList.remove("hidden");
        } else {
            document.getElementById("userDashboard").classList.remove("hidden");
            console.log(userDashboard);
        }
        document.getElementById("loginEmail").value = "";
        document.getElementById("loginPassword").value = "";

    } catch (err) {
        console.error(err);
        alert("Le serveur est indisponible");
    }
    
}



async function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("tous les champs sont obligatoires");
        return;
    }

    try {
        await fetch("http://localhost:3000/utilisateurs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nom: name,
                email,
                motDePasse: password,
                role: "user"
            })
        });

        alert("compte créé avec succès ! Veuillez vous connecter.!!!!");

        document.getElementById("inscription").classList.add("hidden");
        document.getElementById("connexion").classList.remove("hidden");

        
        document.getElementById("name").value = "";
        document.getElementById("address").value = "";
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
        document.getElementById("terms").checked = false;

    } catch (err) {
        console.error(err);
        alert("erreur register");
    }
}





function logout() {
    document.getElementById("admin").classList.add("hidden");
    document.getElementById("userDashboard").classList.add("hidden");
    document.getElementById("connexion").classList.remove("hidden");
    document.getElementById("loginEmail").value = "";
document.getElementById("loginPassword").value = "";
}
