(function () {
  function wrzucStopke() {
    const html = `
            <div class="the-veri-end">
                <small>&#x1F12F; <span id="rok"></span> wegrzvnxwski. Wszystkie prawa nie istnieją.</small>
            </div>
    `;
    const lo = document.getElementById("stopka");
    if (lo) lo.innerHTML = html;
    document.getElementById("rok").textContent = new Date().getFullYear();
  }

  function miniNavbarek() {
    const html = `
                <ul class="minimal-nav">
                    <li><a href="index" title="Strona główna" class="nav-link"><img src="images/icons/home.png" alt="Strona główna"></a></li>
                    <li><a href="aboutme" title="O mnie" class="nav-link"><img src="images/icons/aboutme.png" alt="O mnie"></a></li>
                    <li><a href="albums" title="Albumy, które siadły" class="nav-link"><img src="images/icons/albums.png" alt="Albumy, które siadły"></a></li>
                    <li><a href="ksiazki" title="Moja biblioteczka" class="nav-link"><img src="images/icons/book.png" alt="książka"></a></li>
                </ul>
    `;
    const lo = document.getElementById("navbarek");
    if (lo) lo.innerHTML = html;
  }

    document.addEventListener("DOMContentLoaded", () => {
    wrzucStopke();
    miniNavbarek();
  });
})();

// menus kontekstowy

const menuItems = [
    { label: "⌂  Homepage", action: "home" },
    { label: "←  Go back", action: "back" },
    { label: "⟳  Reload", action: "reload" },
    { separator: true },
    { label: "▣  Copy page URL", action: "copy" },
    { label: "🐦︎  Feed the birbs", action: "birbs" },
    { separator: true },
    { label: "🚎︎  Trolleybus?", action: "trolleybus", danger: true }
];

let activeMenu = null;

function closeMenu() {
    activeMenu?.remove();
    activeMenu = null;
}

function createMenu(x, y) {
    closeMenu();

    const menu = document.createElement("div");
    menu.className = "context-menu";

    menuItems.forEach(item => {
        if (item.separator) {
            const separator = document.createElement("div");
            separator.className = "menu-separator";
            menu.appendChild(separator);
            return;
        }

        const button = document.createElement("button");
        button.textContent = item.label;

        if (item.danger) button.classList.add("danger");

        button.addEventListener("click", () => {
            handleAction(item.action);
            closeMenu();
        });

        menu.appendChild(button);
    });

    document.body.appendChild(menu);
    activeMenu = menu;

    const rect = menu.getBoundingClientRect();

    menu.style.left =
        `${Math.max(5, Math.min(x, innerWidth - rect.width - 5))}px`;

    menu.style.top =
        `${Math.max(5, Math.min(y, innerHeight - rect.height - 5))}px`;
}

function handleAction(action) {
    switch (action) {
        case "home":
            location.href = "./";
            break;
        case "back":
            history.back();
            break;
        case "reload":
            location.reload();
            break;
        case "copy":
            navigator.clipboard.writeText(location.href);
            break;
        case "birbs":
            window.open("https://www.youtube.com/watch?v=Ujd5E9wTqfs", "_blank", "noopener,noreferrer"); // ptoki sobie żrą
            break;
        case "trolleybus":
            window.open("https://www.youtube.com/@tyskielinietrolejbusowe6171", "_blank", "noopener,noreferrer");
            break;
    }
}

document.addEventListener("contextmenu", event => {
    event.preventDefault();
    createMenu(event.clientX, event.clientY);
});

document.addEventListener("pointerdown", event => {
    if (activeMenu && !activeMenu.contains(event.target)) {
        closeMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
});

// easter eggi tu

function wsadzWroblaDoPierdla(){
  while(document.body.firstChild){
    document.body.removeChild(document.body.firstChild);
  }
  document.body.style.background = "black";
  const wrobelDoPierdla = document.createElement("div");
  const paragrafik = document.createElement("h2");
  wrobelDoPierdla.classList.add('wrapper-index');
  paragrafik.textContent = "I dumny ty z siebie człowieku jesteś? Niewinnego ptaszka wsadzić do więzienia? Dobrze ty się czujesz? Potrzebujesz pomocy psychiatrycznej? Weź się ogarnij, bo to co zrobiłeś jest naprawdę złe. Wróbel do pierdla, a ty do psychiatryka. Serio, ogarnij się. Wróbel to niewinny ptaszek, a ty go wsadziłeś do pierdla. Co z tobą nie tak? Czy ty naprawdę myślisz, że to jest w porządku? To jest naprawdę złe. Teraz idź do sądu penitencjarnego i walcz żeby biedaka wydostać. No, ja tu czekam. Idź i napraw swój błąd, ja sobie tutaj poczekam, mam książkę, mam picie, mam czas. No, dawaj, na co czekasz? Idź i rób swoje. A jak nie to ja tu będę siedział i będę cię wyzywał od złych ludzi, którzy wsadzają niewinne ptaszki do pierdla. No, dawaj, idź już, nie marnuj mojego i swojego czasu. Idź siedzieć za niego nawet, to zrozumiesz jak to jest. Co prawda ty nie masz skrzydełek do zakucia, ale należy ci się. No idź już. Ileż można.";
  wrobelDoPierdla.appendChild(paragrafik);
  document.body.appendChild(wrobelDoPierdla);
}

function wyciagnalemWroblaZPierdla(){
  location.reload();
}

async function wsadzKapisiaDoCeliWrobla(){
  while(document.body.firstChild){
    document.body.removeChild(document.body.firstChild);
  }
  document.body.style.background = "black";
  const KapisTezDoPierdla = document.createElement("div");
  const disclaimer = document.createElement("h2");
  KapisTezDoPierdla.classList.add('wrapper-index');
  disclaimer.textContent = "Mnie też? No dobra, to elo, ja idę. Ale tu ciasno, ta cela serio nadaje się tylko dla wróblaków...";
  KapisTezDoPierdla.appendChild(disclaimer);
  document.body.appendChild(KapisTezDoPierdla);
  await new Promise(resolve => setTimeout(resolve, 5000));
  KapisTezDoPierdla.removeChild(disclaimer);
  document.body.removeChild(KapisTezDoPierdla);
  document.body.style.background = "white";
}