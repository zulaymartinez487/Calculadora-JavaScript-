
// --- Funciones auxiliares ---
function parseSet(input) {
  return input.split(',').map(s => s.trim()).filter(s => s.length > 0);
}

function union(A, B) {
  return [...new Set([...A, ...B])];
}

function intersection(A, B) {
  return A.filter(x => B.includes(x));
}

function difference(A, B) {
  return A.filter(x => !B.includes(x));
}

function concatenation(A, B) {
  let result = [];
  A.forEach(a => {
    B.forEach(b => {
      result.push(a + b);
    });
  });
  return result;
}

function power(A, n) {
  if (n === 0) return ['ε'];
  let result = A;
  for (let i = 1; i < n; i++) {
    result = concatenation(result, A);
  }
  return result;
}

function inverse(A) {
  return A.map(x => x.split('').reverse().join(''));
}

function kleene(A, limit = 3) {
  let result = ['ε'];
  let current = A;
  for (let i = 1; i <= limit; i++) {
    result = union(result, current);
    current = concatenation(current, A);
  }
  return result;
}

function positive(A, limit = 3) {
  let result = [];
  let current = A;
  for (let i = 1; i <= limit; i++) {
    result = union(result, current);
    current = concatenation(current, A);
  }
  return result;
}

// --- Manejo del DOM ---
function calculate() {
  const A = parseSet(document.getElementById('setA').value);
  const B = parseSet(document.getElementById('setB').value);
  const operation = document.getElementById('operation').value;
  let result = [];

  switch (operation) {
    case 'union':
      result = union(A, B);
      break;
    case 'intersection':
      result = intersection(A, B);
      break;
    case 'a-b':
      result = difference(A, B);
      break;
    case 'b-a':
      result = difference(B, A);
      break;
    case 'concat':
      result = concatenation(A, B);
      break;
    case 'power':
      const n = parseInt(prompt("Ingrese la potencia n:"), 10);
      result = power(A, n);
      break;
    case 'inverse':
      result = inverse(A);
      break;
    case 'kleene':
      result = kleene(A);
      break;
    case 'positive':
      result = positive(A);
      break;
  }

  document.getElementById('result').innerText = `{ ${result.join(', ')} }`;
}