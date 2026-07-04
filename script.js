/* ===========================
   QUESTIONS
=========================== */

const questions = [

{
    question:"Yüksek merdiven + eriyen dondurma = ?",
    answers:[
        "Galata",
        "Beşiktaş",
        "Bebek",
        "Kuzguncuk"
    ],
    correct:3
},

{
    question:"Peki ya Ayılı Dükkan?",
    answers:[
        "Karaköy",
        "Moda",
        "Beşiktaş",
        "Üsküdar"
    ],
    correct:0
},

{
    question:"Hediyemi beğendin mi?",
    answers:[
        "Evet",
        "Çok Evet",
        "Baya Bi Evet",
        "Çok Çok Evet"
    ],
    correct:2
},

{
    question:"Bugünün sahibi kim?",
    answers:[
        "Doğa",
        "Ferdi Kadığoğlu",
        "Teoman",
        "Bizim Çocuklar"
    ],
    correct:0
},

{
    question:"En güzel Boza Hangisiydi?",
    answers:[
        "Vefa",
        "Bomontideki adam",
        "Fatihteki adam",
        "Hiçbiri"
    ],
    correct:1
}

];

let currentQuestion = 0;
let lastTap = 0;

/* ===========================
   INTRO
=========================== */

window.onload = () => {

    setTimeout(() => line1.style.opacity = 1,500);

    setTimeout(() => line2.style.opacity = 1,1800);

    setTimeout(() => line3.style.opacity = 1,3200);

    setTimeout(() => tapText.style.opacity = 1,5200);

}

/* ===========================
   DOUBLE TAP
=========================== */

document.addEventListener("dblclick",startExperience);

document.addEventListener("touchend",(e)=>{

    const now = Date.now();

    if(now-lastTap<350){

        startExperience();

    }

    lastTap = now;

});

/* ===========================
   START
=========================== */

function startExperience(){

    intro.style.opacity = 0;

    setTimeout(()=>{

        intro.style.display="none";

        quiz.style.display="flex";

        showQuestion();

    },1000);

}

/* ===========================
   SHOW QUESTION
=========================== */

function showQuestion(){

    const q = questions[currentQuestion];

    questionNumber.innerHTML =
    `❤️ Soru ${currentQuestion+1} / ${questions.length}`;

    question.innerHTML = q.question;

    answers.innerHTML = "";

    q.answers.forEach((text,index)=>{

        const btn = document.createElement("button");

        btn.className="answer";

        btn.innerHTML=text;

        btn.onclick=()=>checkAnswer(index);

        answers.appendChild(btn);

    });

}

/* ===========================
   CHECK
=========================== */

function checkAnswer(index){

    const q = questions[currentQuestion];

    const buttons =
    document.querySelectorAll(".answer");

    if(index===q.correct){

        buttons[index].classList.add("correct");

        setTimeout(()=>{

            currentQuestion++;

            if(currentQuestion>=questions.length){

                startVideo();

            }

            else{

                showQuestion();

            }

        },900);

    }

    else{

        buttons[index].classList.add("wrong");

        document.querySelector(".quizCard")
        .classList.add("shake");

        setTimeout(()=>{

            buttons[index].classList.remove("wrong");

            document.querySelector(".quizCard")
            .classList.remove("shake");

        },500);

    }

}

/* ===========================
   VIDEO
=========================== */

function startVideo(){

    quiz.style.display="none";

    videoSection.style.display="flex";

    videoSection.innerHTML=`

    <video
        id="birthdayVideo"
        autoplay
        playsinline>

        <source
        src="assets/video/video.mp4"
        type="video/mp4">

    </video>

    `;

    const video =
    document.getElementById("birthdayVideo");

    video.play();

    video.onended=()=>{

        showFinal();

    };

}

/* ===========================
   FINAL
=========================== */

function showFinal(){

    videoSection.style.display="none";

    final.style.display="flex";

}