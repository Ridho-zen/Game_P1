// Data Cerita: Tinggal masukkan nama file gambar ke slot posisi yang diinginkan
const cerita = [
  { 
    id: 1,
    nama: "Eve", warnaNama: "#e74c3c",
    teks: "Kamu Jadi Kerja Kelompok di Rumah ku Reza?", 
    gambarTengah: "Eve_Surprise.png", gambarKiri: "", gambarKanan: "", // <== Posisinya di TENGAH
    bgm: "bgm_seram.mp3", sfx: "", bg: "bg_koridor.jpg", lanjutKe: 2
  },
  { 
    id: 2,
    nama: "Reza", warnaNama: "#3498db", 
    teks: "Jadi Kok", 
    gambarTengah: "Eve_Neutral.png", gambarKiri: "", gambarKanan: "", // <== Posisinya di KIRI & KANAN
    bgm: "", sfx: "", bg: "", lanjutKe: 3
  },
  {
    id: 3,
    nama: "Alice", warnaNama: "#e74c3c", 
    teks: "Aku Satu Kelompok Dengan Kalian Buka...?",
    gambarTengah: "", gambarKiri: "Eve_Angry.png", gambarKanan: "Alice_Blush.png", // <== Posisinya di KIRI SAJA
    bgm: "", sfx: "", bg: "", lanjutKe: 4
  },
  {
    id: 4,
    nama: "Alice", warnaNama: "#e74c3c", 
    teks: "Kalian Mau Ninggalin Aku Ya..?",
    gambarTengah: "", gambarKiri: "Eve_Angry.png", gambarKanan: "Alice_Doubt.png", // <== Posisinya di KIRI SAJA
    bgm: "", sfx: "", bg: "", lanjutKe: 5
  },
  {
    id: 5,
    nama: "", warnaNama: "",
    teks: "",
    gambarTengah: "", gambarKiri: "Eve_Laugh.png", gambarKanan: "Alice_Doubt.png", bgm: "", sfx: "", bg: "",
    pilihan: [
      { teksTombol: "Iyalah, Ngapain Ngajak Kamu", lompatKeId: 6 },
      { teksTombol: "Ngga Kok, Baru Mau Nyari Kamu", lompatKeId: 7 }
    ]
  },
  {
    id: 6,
    nama: "Reza", warnaNama: "#3498db",
    teks: "Iyalah, Ngapain Ngajak Kamu",
    gambarTengah: "", gambarKiri: "Eve_Laugh.png", gambarKanan: "Alice_Doubt.png", 
    bgm: "", sfx: "", bg: "", lanjutKe: 8
  },
  {
    id: 8,
    nama: "Alice", warnaNama: "#e74c3c",
    teks: "Walau Ga di Ajak Aku Bakal Ikutin Sih",
    gambarTengah: "", gambarKiri: "Eve_Angry.png", gambarKanan: "Alice_Teasing.png",
    bgm: "", sfx: "", bg: "bg_koridor.jpg", lanjutKe: "tamat_bad"
  },
  {
    id: 7,
    nama: "Reza", warnaNama: "#3498db",
    teks: "Ngga Kok, Baru Mau Nyari Kamu",
    gambarTengah: "", gambarKiri: "Eve_Angry.png", gambarKanan: "Alice_Embarrassed.png", 
    bgm: "", sfx: "", bg: "", lanjutKe: 9
  },
  {
    id: 9,
    nama: "Eve", warnaNama: "#e74c3c",
    teks: "Ngga Mungkin Kami Ninggalin Kamu Alice",
    gambarTengah: "", gambarKiri: "Eve_Laugh.png", gambarKanan: "Alice_Teasing.png",
    bgm: "", sfx: "", bg: "bg_koridor.jpg", lanjutKe: "tamat_bad"
  },
];

let dataSekarang = cerita[0];
let pengetik = null;
let sedangMemilih = false;

const audioBGM = new Audio(); audioBGM.loop = true;
const audioSFX = new Audio();

const gameContainer = document.getElementById("game-container");
const choicesContainer = document.getElementById("choices-container");
const charName = document.getElementById("char-name");
const charText = document.getElementById("char-text");
const gameBg = document.getElementById("game-bg");

// Ambil ketiga elemen gambar dari HTML
const charSpriteLeft = document.getElementById("char-sprite-left");
const charSpriteCenter = document.getElementById("char-sprite-center");
const charSpriteRight = document.getElementById("char-sprite-right");

function efekKetik(teksMurni, kecepatan) {
  clearInterval(pengetik);
  charText.textContent = "";
  let indexHuruf = 0;
  pengetik = setInterval(() => {
    if (indexHuruf < teksMurni.length) {
      charText.textContent += teksMurni.charAt(indexHuruf);
      indexHuruf++;
    } else {
      clearInterval(pengetik);
      if (dataSekarang.pilihan) {
        tampilkanTombolPilihan(dataSekarang.pilihan);
      }
    }
  }, kecepatan);
}

function tampilkanTombolPilihan(daftarPilihan) {
  sedangMemilih = true;
  choicesContainer.innerHTML = "";
  daftarPilihan.forEach(pil => {
    const tombol = document.createElement("button");
    tombol.classList.add("btn-choice");
    tombol.innerText = pil.teksTombol;
    tombol.addEventListener("click", (e) => {
      e.stopPropagation();
      choicesContainer.innerHTML = "";
      sedangMemilih = false;
      dataSekarang = cerita.find(c => c.id === pil.lompatKeId);
      jalankanGame();
    });
    choicesContainer.appendChild(tombol);
  });
}

function jalankanGame() {
  if (!dataSekarang) return;

  efekKetik(dataSekarang.teks, 40);

  // Logika Nama & Warna Teks
  if (dataSekarang.nama === "") {
    charName.style.display = "none";
  } else {
    charName.style.display = "block";
    charName.innerText = dataSekarang.nama;
    charName.style.color = dataSekarang.warnaNama; 
  }

  // 1. Logika Gambar Kiri
  if (dataSekarang.gambarKiri && dataSekarang.gambarKiri !== "") {
    charSpriteLeft.style.display = "block";
    charSpriteLeft.src = "image/" + dataSekarang.gambarKiri;
  } else {
    charSpriteLeft.style.display = "none";
  }

  // 2. Logika Gambar Tengah (BARU)
  if (dataSekarang.gambarTengah && dataSekarang.gambarTengah !== "") {
    charSpriteCenter.style.display = "block";
    charSpriteCenter.src = "image/" + dataSekarang.gambarTengah;
  } else {
    charSpriteCenter.style.display = "none";
  }

  // 3. Logika Gambar Kanan
  if (dataSekarang.gambarKanan && dataSekarang.gambarKanan !== "") {
    charSpriteRight.style.display = "block";
    charSpriteRight.src = "image/" + dataSekarang.gambarKanan;
  } else {
    charSpriteRight.style.display = "none";
  }

  // Audio & BG
  if (dataSekarang.bgm && dataSekarang.bgm !== "") {
    audioBGM.src = "audio/" + dataSekarang.bgm;
    audioBGM.play().catch(err => console.log("Menunggu klik pertama."));
  }
  if (dataSekarang.sfx && dataSekarang.sfx !== "") {
    audioSFX.src = "audio/" + dataSekarang.sfx;
    audioSFX.play();
  }
  if (dataSekarang.bg && dataSekarang.bg !== "") {
    gameBg.src = "image/" + dataSekarang.bg;
  }
}

gameContainer.addEventListener("click", () => {
  if (sedangMemilih) return;

  if (dataSekarang.lanjutKe === "tamat_bad") {
    clearInterval(pengetik); audioBGM.pause();
    charName.style.display = "none"; charSpriteLeft.style.display = "none"; charSpriteCenter.style.display = "none"; charSpriteRight.style.display = "none";
    charText.textContent = "Reza, Eve Dan Alice pun Kerumah Eve Untuk Kerja Kelompok---";
  } else if (dataSekarang.lanjutKe === "tamat_good") {
    clearInterval(pengetik); audioBGM.pause();
    charName.style.display = "none"; charSpriteLeft.style.display = "none"; charSpriteCenter.style.display = "none"; charSpriteRight.style.display = "none";
    charText.textContent = "--- GOOD ENDING: Berhasil Kabur Bersama Zilch ---";
  } else if (dataSekarang.lanjutKe) {
    dataSekarang = cerita.find(c => c.id === dataSekarang.lanjutKe);
    jalankanGame();
  } else if (!dataSekarang.pilihan) {
    clearInterval(pengetik); audioBGM.pause();
    charText.textContent = "Game Selesai!";
  }
});

jalankanGame();