JavaScript

const CACHE = "wb-eletricista-v1";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
    alert("O Android bloqueou a cópia automática. Toque no texto abaixo e escolha Copiar.");
  }
}

function mostrarResumo() {
  const texto = montarTexto();
  document.getElementById("resumoPreview").value = texto;
  return texto;
}

async function copiarResumo() {
  const texto = mostrarResumo();
  try {
    await navigator.clipboard.writeText(texto);
    alert("Resumo copiado. Dá para colar no WhatsApp quando tiver sinal.");
  } catch {
    const campo = document.getElementById("resumoPreview");
    campo.focus();
    campo.select();
    alert("Selecione e copie o texto exibido abaixo.");
  }
}

function enviarWhatsApp() {
  const texto = mostrarResumo();
  if (!navigator.onLine) {
    alert("Sem internet no momento. O texto foi montado abaixo para você copiar.");
    return;
  }
  const url = `https://wa.me/5519996188839?text=${encodeURIComponent(texto)}`;
  window.location.href = url;
}
