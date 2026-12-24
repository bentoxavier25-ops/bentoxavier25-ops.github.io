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
  const campo = document.getElementById("resumoPreview");
  if (campo) {
    campo.value = texto;
  }
  return texto;
}

function copiarResumo() {
  const campo = document.getElementById("resumoPreview");
  const texto = mostrarResumo();

  if (!campo) {
    alert("Campo de resumo não encontrado no HTML.");
    return;
  }

  const copiarComExecCommand = () => {
    campo.readOnly = false;
    campo.focus();
    campo.select();
    campo.setSelectionRange(0, campo.value.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    campo.readOnly = true;
    return ok;
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(texto).then(
      () => alert("Resumo copiado."),
      () => {
        if (copiarComExecCommand()) {
          alert("Resumo copiado.");
        } else {
          alert("Toque no texto abaixo e escolha Copiar.");
        }
      }
    );
    return;
  }

  if (copiarComExecCommand()) {
    alert("Resumo copiado.");
  } else {
    alert("Toque no texto abaixo e escolha Copiar.");
  }
}
