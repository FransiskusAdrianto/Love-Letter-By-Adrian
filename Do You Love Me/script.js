// Animasi hati jatuh di awal
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDelay = Math.random() * 2 + "s";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 3000);
}

setInterval(createHeart, 500);

// Logika tombol
const noButton = document.getElementById("no");
const yesButton = document.getElementById("yes");
const question = document.getElementById("question");
const buttons = document.querySelector(".buttons");
const final = document.getElementById("final");

noButton.addEventListener("mouseover", () => {
  // Pindahkan tombol "Tidak" ke posisi random
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noButton.style.position = "absolute";
  noButton.style.left = x + "px";
  noButton.style.top = y + "px";
});

yesButton.addEventListener("click", () => {
  // Sembunyikan pertanyaan dan tombol, tampilkan pesan akhir
  question.style.display = "none";
  buttons.style.display = "none";
  final.style.display = "block";
  // Tambah animasi hati lebih banyak
  for (let i = 0; i < 20; i++) {
    setTimeout(createHeart, i * 100);
  }
});
