(function () {
  function wrzucStopke() {
    const html = `
            <div class="the-veri-end">
                <small>&copy; <span id="rok"></span> wegrzvnxwski's site. All rights do not exist.</small>
            </div>
    `;
    const lo = document.getElementById("stopka");
    if (lo) lo.innerHTML = html;
    document.getElementById("rok").textContent = new Date().getFullYear();
  }

  function miniNavbarek() {
    const html = `
                <ul class="minimal-nav">
                    <li><a href="index" title="Home" class="nav-link"><img src="../images/home.png" alt="Home"></a></li>
                    <li><a href="aboutme" title="About Me" class="nav-link"><img src="../images/aboutme.png" alt="About Me"></a></li>
                    <li><a href="galeria" title="Gallery" class="nav-link"><img src="../images/galeria.png" alt="Gallery"></a></li>
                    <li><a href="albums" title="Albums" class="nav-link"><img src="../images/albums.png" alt="Albums"></a></li>
                    <li><a href="fortpolio" title="Portfolio" class="nav-link"><img src="../images/portfolio.png" alt="Portfolio"></a></li>
                    <!-- <li><a href="en/" title="English version" class="nav-link"><img src="" alt="">-->
                </ul>
    `;
    const lo = document.getElementById("navbarek");
    if (lo) lo.innerHTML = html;
  }

    /*function highlight(){
    const aktualnaStrona = window.location.pathname;
    const linkiNavbar = document.querySelectorAll(".minimal-nav a");


    linkiNavbar.forEach(link => {
      if (link.getAttribute("href") && aktualnaStrona.includes(link.getAttribute("href"))) {
        link.classList.add("currently-here");
      }
    });
  }*/


    document.addEventListener("DOMContentLoaded", () => {
    wrzucStopke();
    miniNavbarek();
    //highlight();
  });
})();