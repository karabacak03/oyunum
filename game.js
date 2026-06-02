document.body.style.background = "skyblue";
document.body.style.margin = "0";

// ================== DEĞİŞKENLER ==================
let x = 50;
let y = 250;
let hizY = 0;
let yerde = false;
let puan = 0;

let solaGit = false;
let sagaGit = false;

let hizX = 0;

// ================== PUAN ==================
const yazi = document.createElement("h2");
yazi.innerHTML = "Puan: 0";
yazi.style.marginLeft = "10px";
document.body.appendChild(yazi);

// ================== KARAKTER ==================
const kare = document.createElement("div");
kare.style.width = "50px";
kare.style.height = "50px";
kare.style.background = "red";
kare.style.borderRadius = "10px";
kare.style.border = "2px solid black";
kare.style.position = "absolute";
document.body.appendChild(kare);

// ================== ZEMİN ==================
const zemin = document.createElement("div");
zemin.style.position = "fixed";
zemin.style.bottom = "0";
zemin.style.width = "100%";
zemin.style.height = "80px";
zemin.style.background = "green";
document.body.appendChild(zemin);

// ================== PLATFORM ==================
const platform = document.createElement("div");
platform.style.position = "absolute";
platform.style.left = "250px";
platform.style.top = "220px";
platform.style.width = "200px";
platform.style.height = "20px";
platform.style.background = "brown";
document.body.appendChild(platform);

// ================== ALTIN ==================
const altin = document.createElement("div");
altin.style.width = "30px";
altin.style.height = "30px";
altin.style.borderRadius = "50%";
altin.style.background = "gold";
altin.style.position = "absolute";
altin.style.left = "320px";
altin.style.top = "170px";
document.body.appendChild(altin);

// ================== BAYRAK ==================
const bayrak = document.createElement("div");
bayrak.innerHTML = "🏁";
bayrak.style.position = "absolute";
bayrak.style.left = "700px";
bayrak.style.top = "180px";
bayrak.style.fontSize = "50px";
document.body.appendChild(bayrak);

// ================== BUTONLAR ==================
const sol = document.createElement("button");
const sag = document.createElement("button");
const zipla = document.createElement("button");

sol.innerHTML = "⬅";
sag.innerHTML = "➡";
zipla.innerHTML = "⬆";

// pozisyon
sol.style.position = "fixed";
sol.style.bottom = "20px";
sol.style.left = "20px";

sag.style.position = "fixed";
sag.style.bottom = "20px";
sag.style.left = "110px";

zipla.style.position = "fixed";
zipla.style.bottom = "20px";
zipla.style.right = "20px";

// boyut
sol.style.width = sag.style.width = zipla.style.width = "80px";
sol.style.height = sag.style.height = zipla.style.height = "80px";

sol.style.fontSize = sag.style.fontSize = zipla.style.fontSize = "30px";

document.body.appendChild(sol);
document.body.appendChild(sag);
document.body.appendChild(zipla);

// ================== BASILI TUTMA ==================
sol.onmousedown = () => solaGit = true;
sol.onmouseup = () => solaGit = false;
sol.ontouchstart = () => solaGit = true;
sol.ontouchend = () => solaGit = false;

sag.onmousedown = () => sagaGit = true;
sag.onmouseup = () => sagaGit = false;
sag.ontouchstart = () => sagaGit = true;
sag.ontouchend = () => sagaGit = false;

// zıplama
zipla.onclick = () => {
    if (yerde) {
        hizY = -12;
        yerde = false;
    }
};

// ================== OYUN DÖNGÜSÜ ==================
function oyun() {

    // 🧠 SMOOTH HAREKET (yavaş ve kayarak)
    if (solaGit) hizX -= 0.3;
    if (sagaGit) hizX += 0.3;

    // sürtünme (yavaşlama)
    hizX *= 0.85;

    x += hizX;

    // yer çekimi
    hizY += 0.6;
    y += hizY;

    // zemin
    if (y > 250) {
        y = 250;
        hizY = 0;
        yerde = true;
    }

    // platform
    if (
        x + 50 > 250 &&
        x < 450 &&
        y + 50 > 220 &&
        y + 50 < 240 &&
        hizY >= 0
    ) {
        y = 170;
        hizY = 0;
        yerde = true;
    }

    // altın
    if (
        altin.style.display !== "none" &&
        x + 50 > 320 &&
        x < 350 &&
        y < 220
    ) {
        altin.style.display = "none";
        puan++;
        yazi.innerHTML = "Puan: " + puan;
    }

    // bitiş
    if (x > 680) {
        alert("Bölüm Tamamlandı!");
        x = 50;
        hizX = 0;
    }

    kare.style.left = x + "px";
    kare.style.top = y + "px";

    requestAnimationFrame(oyun);
}

oyun();