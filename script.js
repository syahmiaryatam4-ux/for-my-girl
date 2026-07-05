const startScreen = document.getElementById("startScreen");
const card = document.querySelector(".card");
const title = document.getElementById("title");
const text = document.getElementById("text");
const buttons = document.getElementById("buttons");
const music = document.getElementById("music");

const intro = [
{
title:"Hi 👋",
text:"Aku punya sesuatu yang ingin aku sampaikan..."
},
{
title:"😊",
text:"Tolong baca sampai selesai ya."
},
{
title:"❤️",
text:"Karena ini dibuat khusus buat kamu."
},
{
title:"💖",
text:"Do You Want To Be My Girlfriend?"
}
];

let page = 0;

startScreen.onclick = function(){

startScreen.style.opacity="0";

setTimeout(function(){

startScreen.style.display="none";

card.style.display="block";

showIntro();

music.currentTime = 53;
music.play();

music.ontimeupdate = function(){

if(music.currentTime >= 148){

music.pause();
music.currentTime = 53;

}

};

},800);

};

function showIntro(){

title.innerHTML = intro[page].title;
text.innerHTML = intro[page].text;

if(page < intro.length-1){

buttons.innerHTML = `<button id="next">Next ➜</button>`;

document.getElementById("next").onclick=function(){

page++;
showIntro();

};

}else{

buttons.innerHTML=`
<button id="yes">❤️ Yes</button>
<button id="no">💔 No</button>
`;

const no = document.getElementById("no");

function moveNo(){

const maxX = window.innerWidth - no.offsetWidth - 20;
const maxY = window.innerHeight - no.offsetHeight - 20;

no.style.position = "fixed";
no.style.left = Math.random() * maxX + "px";
no.style.top = Math.random() * maxY + "px";

}

no.addEventListener("touchstart", function(e){
e.preventDefault();
moveNo();
});

no.addEventListener("click", function(e){
e.preventDefault();
moveNo();
});

document.getElementById("yes").onclick=openLetter;

}

}
function openLetter(){

const letters=[
`💌 <b>Untuk Kamu ❤️</b><br><br>
Makasih ya udah mau buka website ini. Aku seneng banget kamu udah sampai di halaman ini. 🥹`,

`Aku mungkin bukan orang yang paling sempurna.<br><br>
Tapi aku selalu berusaha jadi orang yang bisa bikin kamu nyaman dan bahagia.`,

`Kalau suatu hari nanti kamu lagi sedih, aku pengen jadi orang yang bisa nemenin kamu.<br><br>
Kalau kamu lagi seneng, aku juga pengen ikut ngerasain senengnya.`,

`Karena buat aku...<br><br>
Kamu itu spesial. ❤️`,

`Jadi...<br><br>
<b>Would You Like To Be My Girlfriend? 💖</b>`
];

let letterPage=0;

showLetter();

function showLetter(){

title.innerHTML="💌";

text.innerHTML=letters[letterPage];

if(letterPage<letters.length-1){

buttons.innerHTML=`
<button id="nextLetter">Next ❤️</button>
`;

document.getElementById("nextLetter").onclick=function(){

letterPage++;

showLetter();

};

}else{

buttons.innerHTML=`
<button id="accept">❤️ Yes, I Will ❤️</button>
`;

document.getElementById("accept").onclick=finishPage;

}

}

}
function finishPage(){

title.innerHTML="❤️ I LOVE YOU ❤️";

text.innerHTML=`
Terima kasih udah baca semuanya. 🥹❤️<br><br>

Semoga hari ini jadi awal dari cerita yang indah buat kita berdua.<br><br>

Aku bakal selalu menghargai apa pun jawaban kamu. 🤍
`;

buttons.innerHTML=`
<button onclick="location.reload()">🔄 Replay</button>
`;

rainHearts();

}

function rainHearts(){

const hearts=document.getElementById("hearts");

const interval=setInterval(function(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=Math.random()>0.5?"❤️":"💖";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(3+Math.random()*3)+"s";

hearts.appendChild(heart);

setTimeout(function(){

heart.remove();

},6000);

},120);

setTimeout(function(){

clearInterval(interval);

},12000);

}