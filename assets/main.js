(function(){
  // WhatsApp: todos os botões .js-wa usam o número definido no index.html
  if (window.WHATSAPP) {
    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(window.MSG || "");
    document.querySelectorAll(".js-wa").forEach(function(a){ a.href = url; a.target = "_blank"; a.rel = "noopener"; });
  }

  // Altura visível de cada janela, para a página rolar até o fim dentro dela
  function medir(){
    document.querySelectorAll(".janela__tela").forEach(function(t){ var img=t.querySelector("img"); if(img) img.style.setProperty("--h", t.clientHeight + "px"); });
  }
  window.addEventListener("resize", medir);
  window.addEventListener("load", medir);
  medir();

  // No celular (sem mouse), a janela rola sozinha quando chega ao meio da tela
  if (window.matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ e.target.classList.toggle("is-rolando", e.isIntersecting); });
    }, { rootMargin: "-35% 0px -35% 0px" });
    document.querySelectorAll(".janela--rola").forEach(function(j){ io.observe(j); });
  }

  // Linha embaixo do topo depois de rolar
  var top = document.querySelector(".top");
  window.addEventListener("scroll", function(){ top.classList.toggle("is-rolou", window.scrollY > 10); }, { passive: true });

})();
