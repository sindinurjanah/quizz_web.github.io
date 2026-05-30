const loader = document.getElementById("loader");

window.onload = () => {
  setTimeout(() => {
    loader.style.display = "none";
  }, 1500);
};

const loginBtn = document.getElementById("loginBtn");
const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");
const startExam = document.getElementById("startExam");

const usernameInput = document.getElementById("username");
const kelasInput = document.getElementById("kelas");

const studentClass = document.getElementById("studentClass");
const sidebarClass = document.getElementById("sidebarClass");

const studentName = document.getElementById("studentName");
const sidebarName = document.getElementById("sidebarName");

loginBtn.addEventListener("click", () => {

  const username = usernameInput.value.trim();
  const kelas = kelasInput.value.trim();

  if(username === "" || kelas === ""){

    showNotification(
      "Silakan isi nama dan kelas terlebih dahulu",
      "warning"
    );

    return;
  }

  loginBtn.innerHTML = `
    <i class="bi bi-arrow-repeat spin"></i>
    Memproses...
  `;

  loginBtn.disabled = true;

  setTimeout(() => {

    loginPage.classList.add("hidden");
    dashboard.classList.remove("hidden");

    studentName.innerText = username;
    sidebarName.innerText = username;

    studentClass.innerText = kelas;
    sidebarClass.innerText = "Kelas : " + kelas;

    showNotification(
      "Data peserta berhasil diverifikasi",
      "success"
    );

    loginBtn.innerHTML = `Masuk`;
    loginBtn.disabled = false;

  }, 1500);

});

function showNotification(message, type){

  const notif = document.createElement("div");

  notif.className = `custom-notification ${type}`;

  notif.innerHTML = `
    <i class="bi ${
      type === "success"
      ? "bi-check-circle-fill"
      : "bi-exclamation-triangle-fill"
    }"></i>

    <span>${message}</span>
  `;

  document.body.appendChild(notif);

  setTimeout(() => {
    notif.classList.add("show");
  },100);

  setTimeout(() => {

    notif.classList.remove("show");

    setTimeout(() => {
      notif.remove();
    },400);

  },3000);

}

const questions = [
{
question:"Apa fungsi utama HTML?",
options:["Mengatur database","Membuat struktur website","Mengatur server","Mengedit gambar","Mengelola jaringan"],
answer:1
},
{
question:"Tag HTML yang digunakan untuk membuat heading terbesar adalah…",
options:["h6","h5>","h4","h3","h1"],
answer:4
},
{
question:"JavaScript digunakan untuk?",
options:["Desain","Interaktivitas website","Membuat gambar","Menyimpan data","Membuat jaringan"],
answer:1
},
{
question:"Tag HTML untuk membuat link adalah?",
options:["img","a","div","span","hr"],
answer:1
},
{
question:"Fungsi alert() pada JavaScript adalah …",
options:["Membuat gambar","Menampilkan pesan popup","Mengambil data dari URL","Menghapus file","Menghubungkan database"],
answer:1
},
{
question:"CSS singkatan dari?",
options:["Creative Style System","Cascading Style Sheets","Computer Style System","Code Sheet Styling","Control Sheets Style"],
answer:1
},
{
question:"Properti CSS untuk mengubah warna teks adalah …",
options:["background","font-size","color","center","text"],
answer:2
},
{
question:"Apa fungsi browser?",
options:["Membuka website","Membuat jaringan","Menganalisis data","Mengedit video","Menghapus file"],
answer:0
},
{
question:"HTML termasuk kedalam...",
options:["Perulangan","Markup Language","Database","Jenis Website","Framework"],
answer:1
},
{
question:"Fungsi atribut onclick pada JavaScript adalah …",
options:["Mengalihkan data","Menjalankan fungsi saat tombol diklik","Mengatur layout","Membuat gambar","Membuka aplikasi lain"],
answer:1
},
{
question:"Struktur dasar website terdiri dari …",
options:["HTML, CSS, JavaScript","MySql, HTML, JavaScript ","Word, Excel, PowerPoint","API (Application Programming Interface)","Excel, CSS, Mysql"],
answer:0
},
{
question:"Tag untuk membuat form adalah …",
options:["form","tr","input","label","button"],
answer:0
},
{
question:"Perintah untuk menampilkan teks di PHP adalah …",
options:["echo","printf","show","Write","Display"],
answer:0
},
{
question:"Input password menggunakan type …",
options:["text","number","password","email","file"],
answer:2
},
{
question:"Apa itu responsive design?",
options:["Website fleksibel","Website rusak","Database","Server","Jaringan"],
answer:0
},
{
question:"Variabel pada PHP diawali dengan simbol …",
options:["!","*","$","#","/"],
answer:2
},
{
question:"Fungsi hosting?",
options:["Menyimpan website","Membuat logo","Desain UI","Menggambar","Menghapus data"],
answer:0
},
{
question:"Penulisan CSS yang benar adalah …",
options:["body = color:red","body {color:red;}","body /color:red","body => red;","body : color=red"],
answer:1
},
{
question:"Fungsi dari tag <br> adalah …",
options:["Menambahkan spasi","Membuat garis","Membuat baris baru","Membuat tabel","Menambah gambar"],
answer:2
},
{
question:"Atribut untuk menentukan alamat gambar pada tag <img> adalah …",
options:["src","href","alt","url","align"],
answer:0
}
];

const examPage = document.getElementById("examPage");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const questionNumber = document.getElementById("questionNumber");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const finishBtn = document.getElementById("finishBtn");

const questionNav = document.getElementById("questionNav");

const answeredCount = document.getElementById("answeredCount");
const unansweredCount = document.getElementById("unansweredCount");

const progressBar = document.getElementById("progressBar");

const timerDisplay = document.getElementById("timer");

const markBtn = document.getElementById("markBtn");

let currentQuestion = 0;
let answers = Array(questions.length).fill(null);
let markedQuestions = [];

function renderQuestion(){

  const q = questions[currentQuestion];

  questionNumber.innerText = `Soal ${currentQuestion + 1}`;
  questionText.innerText = q.question;

  optionsContainer.innerHTML = "";

  q.options.forEach((option,index)=>{

    const div = document.createElement("label");
    div.className = "option";

    div.innerHTML = `
      <input type="radio" name="answer" ${answers[currentQuestion] === index ? "checked" : ""}>
      <span>${String.fromCharCode(65+index)}. ${option}</span>
    `;

    div.addEventListener("click",()=>{

      answers[currentQuestion] = index;
      updateNavigation();

    });

    optionsContainer.appendChild(div);

  });

  updateNavigation();
  updateProgress();

}

function updateNavigation(){

  questionNav.innerHTML = "";

  questions.forEach((q,index)=>{

    const btn = document.createElement("button");

    btn.innerText = index + 1;

    if(index === currentQuestion){
      btn.classList.add("active");
    }else if(markedQuestions.includes(index)){
      btn.classList.add("marked");
    }else if(answers[index] !== null){
      btn.classList.add("answered");
    }else{
      btn.classList.add("not-answered");
    }

    btn.onclick = () => {
      playClick();
      currentQuestion = index;
      renderQuestion();
    };

    questionNav.appendChild(btn);

  });

  const answered = answers.filter(a => a !== null).length;

  answeredCount.innerText = answered;
  unansweredCount.innerText = questions.length - answered;

}

function updateProgress(){

  const answered = answers.filter(a => a !== null).length;
  const percent = (answered / questions.length) * 100;

  progressBar.style.width = percent + "%";

}

nextBtn.addEventListener("click",()=>{

  playClick();

  if(currentQuestion < questions.length -1){
    currentQuestion++;
    renderQuestion();
  }

});

prevBtn.addEventListener("click",()=>{

  playClick();

  if(currentQuestion > 0){
    currentQuestion--;
    renderQuestion();
  }

});

markBtn.addEventListener("click",()=>{

  if(markedQuestions.includes(currentQuestion)){
    markedQuestions = markedQuestions.filter(i => i !== currentQuestion);
  }else{
    markedQuestions.push(currentQuestion);
  }

  updateNavigation();

});

startExam.addEventListener("click", async ()=>{

  dashboard.classList.add("hidden");
  examPage.classList.remove("hidden");

  if(document.documentElement.requestFullscreen){
    document.documentElement.requestFullscreen();
  }

  renderQuestion();
  startTimer();

});

function playClick(){
  document.getElementById("clickSound").play();
}

/* TIMER */

let time = 1800;

function startTimer(){

  const timer = setInterval(()=>{

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    timerDisplay.innerText =
      `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

    time--;

    if(time <= 300){
      timerDisplay.style.color = "orange";
    }

    if(time <= 60){
      timerDisplay.style.color = "red";
    }

    if(time === 300){
      alert("Sisa waktu 5 menit!");
    }

    if(time === 60){
      alert("Sisa waktu 1 menit!");
    }

    if(time < 0){
      clearInterval(timer);
      finishExam();
    }

  },1000);

}

/* FINISH MODAL */

const finishModal = document.getElementById("finishModal");

finishBtn.addEventListener("click",()=>{
  finishModal.classList.remove("hidden");
});

document.getElementById("cancelFinish").addEventListener("click",()=>{
  finishModal.classList.add("hidden");
});

document.getElementById("confirmFinish").addEventListener("click",()=>{
  finishExam();
});

function finishExam(){

  examPage.classList.add("hidden");
  finishModal.classList.add("hidden");

  document.getElementById("resultPage").classList.remove("hidden");

  let correct = 0;

  questions.forEach((q,index)=>{
    if(answers[index] === q.answer){
      correct++;
    }
  });

  let wrong = questions.length - correct;
  let score = Math.round((correct / questions.length) * 100);

  document.getElementById("correctAnswers").innerText = correct;
  document.getElementById("wrongAnswers").innerText = wrong;

  document.getElementById("finalStatus").innerText =
    score >= 75 ? "LULUS" : "TIDAK LULUS";

  animateScore(score);

}

function animateScore(score){

  let count = 0;

  const scoreText = document.getElementById("scoreValue");

  const interval = setInterval(()=>{

    count++;

    scoreText.innerText = count;

    if(count >= score){
      clearInterval(interval);
    }

  },20);

  const circle = document.getElementById("progressCircle");

  const offset = 440 - (440 * score) / 100;

  circle.style.strokeDashoffset = offset;

}

/* WARNING */
window.onbeforeunload = function(){
  return "Ujian sedang berlangsung!";
};