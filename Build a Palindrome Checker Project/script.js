const inputEl = document.getElementById("text-input");
const btn = document.getElementById("check-btn");
const resultEl = document.getElementById("result");

// Mantém mensagens em inglês para os testes da freeCodeCamp
function isPalindrome(text) {
  const cleaned = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/gi, "");
  return cleaned.length > 0 && cleaned === cleaned.split("").reverse().join("");
}

function handleCheck() {
  const raw = inputEl.value;
  if (!raw || raw.trim() === "") {
    alert("Please input a value");
    return;
  }
  const pal = isPalindrome(raw);
  resultEl.style.display = "block";
  resultEl.textContent = pal ? `${raw} is a palindrome.` : `${raw} is not a palindrome.`;
  resultEl.classList.toggle("ok", pal);
  resultEl.classList.toggle("nope", !pal);
}

btn.addEventListener("click", handleCheck);
inputEl.addEventListener("keydown", (e) => { if (e.key === "Enter") handleCheck(); });
