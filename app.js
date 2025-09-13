
const bt_help = document.getElementById("bt_help")
const bt_send = document.getElementById("bt_send")
const help = document.querySelector(".modal-overlay");
const success = document.querySelector(".modal-overlay2")
const closeBtn = document.querySelector("#bt_fechar")
const adv_bt = document.querySelector("#bt_avancar")


bt_help.addEventListener("click",()=>{
    help.classList.add("open-modal")
})
closeBtn.addEventListener("click", () => {
    help.classList.remove("open-modal")
});
const bgMusic = document.getElementById("background-music");

function playMusic() {
    bgMusic.volume = 0.4; // optional
    bgMusic.play().catch((err) => {
        console.warn("Autoplay blocked:", err);
    });
    document.removeEventListener("click", playMusic); // play only once
}

bgMusic.addEventListener("click", playMusic);

function verificarRespostas() {
    // Pegar os valores no momento da verificação (não na carga da página)
    const textA = document.getElementById("inputA").value.trim();
    const textB = document.getElementById("inputB").value.trim();
    const textC = document.getElementById("inputC").value.trim();
    const textD = document.getElementById("inputD").value.trim();

    const respostaA = "QUANDO NOTEI, QUIS IR PARA UM LUGAR RUIM PARA ESCAPAR DE UM PIOR. SER QUE EXISTE ALGO BOM NO MUNDO?";
    const respostaB = "ELES SEMPRE MENTEM PARA MIM. DISSERAM QUE MINHA ME ERA VALENTE E DETERMINADA, MESMO ASSIM ELA FUGIU DE TUDO COM UMA CORDA NO PESCOO. ELA ERA COVARDE. TALVEZ EU SEJA IGUAL ELA.";
    const respostaC = "Eu sabia que eles queriam se livrar de mim. Eu era nova, mas ouvi eles falando sobre, quando acharam que eu ja havia dormido. Por isso cometi o maior erro da minha vida";
    const respostaD = "O experimento de implantação de memórias foi um sucesso. Posso estar um pouco falido depois disso, mas Anakt me protegerá. Agora que Jian conheceu uma versão cruel dela e acredita na própria culpa, não acho que ela vá se reprimir durante a competição de verdade. Ela acredita que matou, sabe que é capaz, então pode fazer isso de novo.";

    let erros = [];

    if (respostaA.toLocaleLowerCase() !== textA.toLowerCase()) {
        erros.push("Resposta A está incorreta.");
    }
    if (respostaB.toLocaleLowerCase() !== textB.toLowerCase()) {
        erros.push("Resposta B está incorreta.");
    }
    if (respostaC.toLocaleLowerCase() !== textC.toLowerCase()) {
        erros.push("Resposta C está incorreta.");
    }
    if (respostaD.toLocaleLowerCase() !== textD.toLowerCase()) {
        erros.push("Resposta D está incorreta.");
    }

    if (erros.length > 0) {
        alert(erros.join("\n")); 
    } else {
        success.classList.add("open-modal");
    }
}

bt_send.addEventListener("click", () => verificarRespostas())

adv_bt.addEventListener("click", ()=>{
    window.location.href = "answer.html";
})