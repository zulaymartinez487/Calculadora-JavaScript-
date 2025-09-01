 function getSets() {
      let U = new Set(document.getElementById("universo").value.split(",").map(x => x.trim()));
      let A = new Set(document.getElementById("conjuntoA").value.split(",").map(x => x.trim()));
      let B = new Set(document.getElementById("conjuntoB").value.split(",").map(x => x.trim()));
      return {U, A, B};
    }

    function pertenencia() {
      let {A} = getSets();
      let elem = document.getElementById("elemento").value.trim();
      let result = A.has(elem) ? `${elem} ∈ A` : `${elem} ∉ A`;
      document.getElementById("resultado").innerText = result;
    }

    function union() {
      let {A, B} = getSets();
      let result = new Set([...A, ...B]);
      document.getElementById("resultado").innerText = `{${[...result].join(",")}}`;
    }

    function interseccion() {
      let {A, B} = getSets();
      let result = new Set([...A].filter(x => B.has(x)));
      document.getElementById("resultado").innerText = `{${[...result].join(",")}}`;
    }

    function complemento() {
      let {U, A} = getSets();
      let result = new Set([...U].filter(x => !A.has(x)));
      document.getElementById("resultado").innerText = `{${[...result].join(",")}}`;
    }

    function diferencia() {
      let {A, B} = getSets();
      let result = new Set([...A].filter(x => !B.has(x)));
      document.getElementById("resultado").innerText = `{${[...result].join(",")}}`;
    }

    function difSimetrica() {
      let {A, B} = getSets();
      let result = new Set([...A].filter(x => !B.has(x)).concat([...B].filter(x => !A.has(x))));
      document.getElementById("resultado").innerText = `{${[...result].join(",")}}`;
    }
