const GAS_URL = "https://script.google.com/macros/s/AKfycbzn_4OFQkwOJj8y-EZwOnG8nesFDyq1hD1F5bLOio1B9SXMS0LRX43uko26AxdaV0YD/exec";

document.getElementById("startBtn").onclick = function(){

    const age =
        document.getElementById("age").value;

    const gender =
        document.querySelector(
            'input[name="gender"]:checked'
        );

    if(age==""){

        alert("年齢を選択してください");

        return;

    }

    if(!gender){

        alert("性別を選択してください");

        return;

    }

    participant.id =
    "P" +
    Date.now().toString() +
    Math.floor(Math.random()*1000);

    participant.age = age;

    participant.gender = gender.value;

    participant.anime =
        document.getElementById("anime").value;

    participant.fashion =
        document.getElementById("fashion").value;

    currentCharacter = 0;

    document
        .getElementById("participant-page")
        .classList.remove("active");

    document
        .getElementById("guide-page")
        .classList.add("active");

    window.scrollTo(0, 0);
        
};

document.getElementById("guideNextBtn").onclick = function(){

    document
        .getElementById("guide-page")
        .classList.remove("active");

    document
        .getElementById("survey-page")
        .classList.add("active");

    window.scrollTo(0, 0);

    loadCharacter(currentCharacter);

};

const characters = [

{
    id:1,

    name:"星野 透子",

    age:"17歳",

    personality:"クール・無口・完璧主義",

    feature:"ダーク・シリアス・近寄りがたい",

    original:"images/input1.png",

    variants:{
        color:"images/input1.png",
        pattern:"images/input1.png",
        material:"images/input1.png",
        silhouette:"images/input1.png",
        exposure:"images/input1.png",
        season:"images/input1.png",
        accessory:"images/input1.png"
    }
},

{
    id:2,

    name:"朝霧 美咲",

    age:"18歳",

    personality:"明るい・活発・元気",

    feature:"爽やか・親しみやすい",

    original:"images/input3.png",

    variants:{
        color:"images/input3.png",
        pattern:"images/input3.png",
        material:"images/input3.png",
        silhouette:"images/input3.png",
        exposure:"images/input3.png",
        season:"images/input3.png",
        accessory:"images/input3.png"
    }
},

{
    id:3,

    name:"神崎 雪",

    age:"19歳",

    personality:"優しい・おっとり",

    feature:"柔らかい・落ち着いた",

    original:"images/input2.png",

    variants:{
        color:"images/input2.png",
        pattern:"images/input2.png",
        material:"images/input2.png",
        silhouette:"images/input2.png",
        exposure:"images/input2.png",
        season:"images/input2.png",
        accessory:"images/input2.png"
    }
}

];

let currentCharacter = 0;
let selectedItem = "";

const labels={color:'色',pattern:'柄',material:'素材',silhouette:'シルエット',exposure:'露出度',season:'季節感',accessory:'装飾'};

const participant = {

    id:"",

    age:"",
    gender:"",
    anime:"",
    fashion:""

};

function loadCharacter(index){

    const c = characters[index];

    // キャラクター番号
    document.getElementById("characterNumber").textContent =
        `キャラクター ${index + 1} / ${characters.length}`;

    // プログレスバー
    document.getElementById("progressText").textContent =
        `${index + 1} / ${characters.length}`;

    document.getElementById("progressBar").value =
        index + 1;

    document.getElementById("progressBar").max =
        characters.length;

    // キャラクター情報
    document.getElementById("character-name").textContent =
        "名前：" + c.name;

    document.getElementById("character-age").textContent =
        "年齢：" + c.age;

    document.getElementById("character-personality").textContent =
        "性格：" + c.personality;

    document.getElementById("character-feature").textContent =
        "特徴：" + c.feature;

    // 元画像
    document.getElementById("originalImage").src =
        c.original;

    // 変更画像を作る
    const grid = document.getElementById("grid");

    grid.innerHTML = "";

    Object.entries(c.variants).forEach(([key,image])=>{

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `

        <img src="${image}" alt="${labels[key]}">

        <h3>${labels[key]}</h3>

        <p>ギャップ萌え度</p>

        <div class="score">

            <label><input type="radio" name="${key}" value="1">1</label>
            <label><input type="radio" name="${key}" value="2">2</label>
            <label><input type="radio" name="${key}" value="3">3</label>
            <label><input type="radio" name="${key}" value="4">4</label>
            <label><input type="radio" name="${key}" value="5">5</label>

        </div>

    `;

    grid.appendChild(card);

});

    selectedItem = "";

    document.getElementById("errorMessage").textContent = "";

}



document.getElementById("nextBtn").onclick = function(){

    const scores = {};

    let complete = true;

    Object.keys(labels).forEach(key=>{

        const checked =
            document.querySelector(`input[name="${key}"]:checked`);

        if(!checked){

            complete = false;

        }else{

            scores[key] = Number(checked.value);

        }

    });

    if(!complete){

        document.getElementById("errorMessage").textContent =
            "すべての画像を評価してください。";

        return;

    }

    answers.push({

        characterId: characters[currentCharacter].id,

        scores: scores

    });

    currentCharacter++;

    if(currentCharacter < characters.length){

        loadCharacter(currentCharacter);

        window.scrollTo(0, 0);

    }else{

        finishSurvey();

    }

};


const answers = [];

async function finishSurvey(){

    const data = {

        participant: participant,

        answers: answers

    };

    try{

        await fetch(GAS_URL,{

            method:"POST",

            mode:"no-cors",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(data)

        });

    }catch(e){

        console.error(e);

    }

    document
        .getElementById("survey-page")
        .classList.remove("active");

    document
        .getElementById("finish-page")
        .classList.add("active");

    window.scrollTo(0, 0);

}
