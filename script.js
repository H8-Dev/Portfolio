    const bg_mode = document.getElementById("mode");
function Lightmode() {
    const body = document.body;
    if(bg_mode.checked){
        body.classList.add("lightmode");
        localStorage.setItem("lightmode", "true");
    }
    else{
        body.classList.remove("lightmode");
        localStorage.setItem("lightmode", "false");
    }
}

const knowledge = ["HTML5", "CSS3", "JavaScript", "Python", "C#", "MySQL", "Google Docs", "Google Sheets"]

function HomeShow(){
    const div_hm = document.getElementById("home");
    const div_prj = document.getElementById("project");
    const div_abt = document.getElementById("about1");
    const div_cnt = document.getElementById("contact");
    const cls_list = div_hm.classList;
    const cls = div_hm.classList.contains('current');


    if(cls == true)
    {
        
        div_prj.classList.remove('current');
        div_abt.classList.remove('current');
        div_cnt.classList.remove('current');
    }
    else{
        div_hm.classList.add('current');

        div_prj.classList.remove('current');
        div_abt.classList.remove('current');
        div_cnt.classList.remove('current');
    }
}

function ProjectShow(){
    const div_hm = document.getElementById("home");
    const div_prj = document.getElementById("project");
    const div_abt = document.getElementById("about1");
    const div_cnt = document.getElementById("contact");
    const cls_list = div_prj.classList;
    const cls = div_prj.classList.contains('current');

    if(cls == true)
    {
        
        div_hm.classList.remove('current');
        div_abt.classList.remove('current');
        div_cnt.classList.remove('current');
    }
    else{
        div_prj.classList.add('current');

        div_hm.classList.remove('current');
        div_abt.classList.remove('current');
        div_cnt.classList.remove('current');
    }
}

function AboutShow(){
    const div_hm = document.getElementById("home");
    const div_prj = document.getElementById("project");
    const div_abt = document.getElementById("about1");
    const div_cnt = document.getElementById("contact");
    const cls_list = div_abt.classList;
    const cls = div_abt.classList.contains('current');

    if(cls == true)
    {
        div_hm.classList.remove('current');
        div_prj.classList.remove('current');
        div_cnt.classList.remove('current');
    }
    else{
        div_abt.classList.add('current');

        div_hm.classList.remove('current');
        div_prj.classList.remove('current');
        div_cnt.classList.remove('current');
    }
}

function ContactShow(){
    const div_hm = document.getElementById("home");
    const div_prj = document.getElementById("project");
    const div_abt = document.getElementById("about1");
    const div_cnt = document.getElementById("contact");
    const cls_list = div_cnt.classList;
    const cls = div_cnt.classList.contains('current');

    if(cls == true)
    {
        
        div_hm.classList.remove('current');
        div_abt.classList.remove('current');
        div_prj.classList.remove('current');
    }
    else{
        div_cnt.classList.add('current');

        div_hm.classList.remove('current');
        div_abt.classList.remove('current');
        div_prj.classList.remove('current');
    }
}

function WipeContact(){
    const form = document.getElementById("contact-form");
    form.reset();
}

const carousel = [
    "<a href='https://github.com/H8-Dev/Display-Mascara' target='_blank'> <img class='prj-ref' src='Prj-Mascara.png' alt='Projetos Máscara'></a> <p class='desc'>Projeto acadêmico utilizando máscara feito em JavaScript</p>",
    // Spaço \\
    "<a href='https://github.com/H8-Dev/Display-Local-Storage' target='_blank'> <img class='prj-ref' src='Prj-LocalStorage.png' alt='Projeto LocalStorage'></a> <p class='desc'>Projeto acadêmico utilizando máscara, local storage e darkmode feito em JavaScript</p>"
    // Spaço, inserir mais itens abaixo caso precise, lembrar de mudar as aspas duplas por simples para funcionar dentro do JS \\
] 
const loop = document.getElementById('loop');
let   loop_index = 0;


function LeftCarousel(){
    if(loop_index > 0){
        loop_index -= 1;
        loop.innerHTML = carousel[loop_index];
    }
    else{
            loop_index = carousel.length - 1;
            loop.innerHTML = carousel[loop_index];
    }
}

function RightCarousel(){
if(loop_index < carousel.length - 1){
 loop_index += 1;
 loop.innerHTML = carousel[loop_index];
}
else{
    loop_index = 0;
    loop.innerHTML = carousel[loop_index];
}
    
}


addEventListener("DOMContentLoaded", ()=>{
    const textElement = document.getElementById('knowledge');
    let knowledgeIndex = 0;
    let letterIndex = 0;
    const typingSpeed = 150; // milissegundos por letra
    const erasingSpeed = 100; // milissegundos por letra ao apagar
    const pauseTime = 3000; // tempo de pausa antes de apagar/mudar de frase
    function printLetters(knowledge) {
        if (letterIndex == knowledge.length) {
            // Frase completa, pausar e começar a apagar
            setTimeout(clearLetters, pauseTime);
        } else if (letterIndex < knowledge.length) {
            textElement.textContent += knowledge.charAt(letterIndex);
            letterIndex += 1;
            setTimeout(function () {
                printLetters(knowledge);
            }, typingSpeed);
        }
    }

    function clearLetters() {
        if (letterIndex == -1) {
            // Frase apagada, mudar para a próxima
            knowledgeIndex = (knowledgeIndex + 1) % knowledge.length;
            letterIndex = 0;
            setTimeout(function () {
                printLetters(knowledge[knowledgeIndex]);
            }, typingSpeed);
        } else if (letterIndex > -1) {
            const updatedknowledge = knowledge[knowledgeIndex].substring(0, letterIndex);
            textElement.textContent = updatedknowledge;
            letterIndex -= 1;
            setTimeout(clearLetters, erasingSpeed);
        }
    }
    printLetters(knowledge[knowledgeIndex]);

    loop.innerHTML = carousel[0];
    const lightmodeSetting = localStorage.getItem("lightmode");
    if(lightmodeSetting === "true"){
        bg_mode.checked = true;
    }
    else{
        bg_mode.checked = false;
    }
    Lightmode();
})