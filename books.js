async function zaladujRecenzje() {
            try {
                const response = await fetch('books.json');
                const ksiazki = await response.json();
                const smietnik = document.getElementById('lista-recenzji');

                ksiazki.forEach((ksiazka, i) => {
                    const sekcja = document.createElement('section');
                    sekcja.className = 'recenzja-blok';

                    if (i % 2 === 0){
                        sekcja.className = 'recenzja-blok ksiazka-lewak';
                    } 
                    else{
                        sekcja.className = 'recenzja-blok ksiazka-prawak';
                    }

                    sekcja.innerHTML = `
                        <div class="okladka-kontener">
                            <img src="${ksiazka.okladka}" alt="${ksiazka.tytul}">
                        </div>
                        <div class="tresc-recenzji">
                            <h3>${ksiazka.tytul}</h3>
                            <h4>${ksiazka.autor}</h4>
                            <p>${ksiazka.opinia}</p>
                        </div>
                    `;
                    smietnik.appendChild(sekcja);
                });
            } 
            catch(error){
                console.error("Błąd ładowania książek:", error);
            }
        }
        window.onload = zaladujRecenzje;