async function zaladujMuzyke() {
            const response = await fetch('albums.json');
            const albumy = await response.json();

            const sekcjaSpotify = document.getElementById('spotify-smietnik');
            const sekcjaUnderground = document.getElementById('underground-smietnik');

            const naSpotify = albumy.filter(album => album.czySpotify === true);
            const bezSpotify = albumy.filter(album => album.czySpotify === false);

            naSpotify.forEach(album => {
                sekcjaSpotify.innerHTML += `
                    <a href="${album.url}" target="_blank">
                        <img src="${album.okladka}" alt="${album.tytul}">
                    </a>
                `;
            });

            bezSpotify.forEach(album => {
                sekcjaUnderground.innerHTML += `
                    <a href="${album.url}" target="_blank" rel="noopener noreferrer">
                        <img src="${album.okladka}" alt="${album.tytul}">
                    </a>
                `;
            });
        }

        document.addEventListener('DOMContentLoaded', zaladujMuzyke);