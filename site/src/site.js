// site.js — comportamento mínimo. Sem dependência, sem cookie, sem rastreador.
(() => {
  const doc = document.documentElement;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Topo ganha borda ao rolar
  const topo = document.querySelector("[data-topo]");
  const aoRolar = () => topo && topo.classList.toggle("is-rolado", window.scrollY > 8);
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  // Revelação suave (só com IntersectionObserver e sem movimento reduzido)
  const revelaveis = document.querySelectorAll("[data-revela]");
  if (!reduzido && "IntersectionObserver" in window && revelaveis.length) {
    doc.classList.add("js");
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visto");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    revelaveis.forEach((el) => io.observe(el));
  }

  // Botão fixo no celular: aparece depois do topo da página e some no bloco final (que já tem o botão)
  const fixo = document.querySelector("[data-cta-fixo]");
  const hero = document.querySelector("[data-hero]");
  const final = document.getElementById("contato");
  if (fixo && hero && "IntersectionObserver" in window) {
    fixo.hidden = false;
    document.body.classList.add("tem-cta-fixo");
    let passouHero = false;
    let noFinal = false;
    const atualizar = () => fixo.classList.toggle("is-visivel", passouHero && !noFinal);
    new IntersectionObserver(([e]) => { passouHero = !e.isIntersecting; atualizar(); }).observe(hero);
    if (final) new IntersectionObserver(([e]) => { noFinal = e.isIntersecting; atualizar(); }).observe(final);
  }

  // Eventos de conversão: ficam numa fila local (window.conteraEventos) até existir medição aprovada (backlog D-05).
  const fila = (window.conteraEventos = window.conteraEventos || []);
  const registrar = (evento, dados) => fila.push({ evento, ...dados, em: Date.now() });
  document.addEventListener("click", (ev) => {
    const alvo = ev.target.closest("[data-evento]");
    if (alvo) registrar(alvo.dataset.evento, { origem: alvo.dataset.origem || "" });
  });
  document.querySelectorAll("[data-evento-abrir]").forEach((d) =>
    d.addEventListener("toggle", () => d.open && registrar(d.dataset.eventoAbrir, { item: d.dataset.faq }))
  );
})();
