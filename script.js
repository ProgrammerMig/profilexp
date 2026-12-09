horas = document.getElementById('horas')
const popup = document.getElementById('popup-structure')
popup_name = document.getElementById('popup-name')
popup_icon = document.getElementById('popup-icon')
popup_body = document.getElementById('popup-body')


setInterval(() => {
    hoje = new Date()

    horaAtual = String(hoje.getHours()).padStart(2, "0")
    minAtual = String(hoje.getMinutes()).padStart(2, "0")
    horas.innerText = `${horaAtual}:${minAtual}`
}, 500)

function openpopup(app){
    popup.classList.add('shown')
    popup.classList.remove('hidden')

    popup_icon.src = `assets/apps/${app}.png`

    if(app == "sofiaarruda"){
        popup_name.innerText = 'Sofia Arruda' + ' - Portfólio'
    } else if (app == "miguelthomas"){
        popup_name.innerText = 'Miguel Thomas' + ' - Portfólio'
        popup_body.innerHTML = `
                <!-- Profile é pra colocar suas informações! -->
                <div id="profile">
                    <!-- Sua foto de perfil aqui -->
                    <img src="assets/popup-images/pfps/miguelthomas.png" id="profile-picture" alt="pfp">

                    <!-- Nessa div que tem as informações. -->
                    <div style="text-align: left;">
                        <!-- Nome completo -->
                        <h3 id="profile-name">Miguel Thomas dos Santos Cavalheiro</h3>

                        <!-- Colocar o que gosta de estudar e por que estuda (na área de programação) -->
                        <p id="profile-bio">Estudo programação pela arte de se expressar através de linhas de código.</p>
                        <p id="profile-bio">Gosto de criar interfaces personalizadas e trabalhar com JavaScript.</p>

                        <!-- Nessa div é pra colocar o github e o e-mail da escola -->
                        <div id="socials">
                            <div id="social">
                                <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                    <!-- MUDA A HREF! -->
                                    <a href="https://github.com/ProgrammerMig" target="_blank">
                                        <img src="assets/github-icon.png" id="social-icon">
                                    </a>
                                    <!-- NOME DO PERFIL -->
                                    <p>ProgrammerMig</p>
                                </div>
                                <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                    <img src="assets/gmail.png" id="social-icon">
                                    <!-- SEU E-MAIL DA ESCOLA -->
                                    <p>miguel.cavalheiro@aluno.cps.sp.gov.br</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <hr>
                <!-- Aqui que vai ter os projetos. -->
                <div>
                    <h3 id="title">Projetos selecionados</h3>
                    <div id="projects">
                        <div id="project">
                            <img src="assets/popup-images/projects/miguelt-1.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">Incognito</p>
                                <p id="project-bio">Incognito é um projeto que simula um teste do polígrafo, percorrendo o caso de um assassinato (fictício) que ocorreu durante a madrugada do dia 23/08/2026. O detetive Incognito entrevista o usuário com 10 perguntas relacionadas ao caso, e ao final do teste, o usuário é "dispensado".</p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, com Incognito, sinto que melhorei meu raciocínio lógico, sinto também que foi uma inovação em relação ao projeto anterior: Life's a Mess. A maior dificuldade que tive foi com a responsividade do site, que não ficou perfeita, mas ficou agradável o suficiente.</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://programmermig.github.io/incognito/" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/ProgrammerMig/incognito" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                        <hr id="project-hr">
                        <div id="project">
                            <img src="assets/popup-images/projects/miguelt-2.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">Life's a Mess</p>
                                <p id="project-bio">Life's a Mess é um projeto que sua caracteristica principal era uma contagem regressiva de dias, a base do projeto era o suposto lançamento de um álbum na plataforma Spotify e YouTube, com a opção de prever a música e ir para as redes sociais citadas.</p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, com ele, aprendi a fazer visualizadores de áudio com a tag Canvas do HTML, foi uma experiência estressante devido aos formatos de áudio, de longe a maior dificuldade com um projeto que já tive, mas apesar dos pesares, foi divertido.</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://programmermig.github.io/lifes-a-mess/" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/ProgrammerMig/lifes-a-mess" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                        <hr id="project-hr">
                        <div id="project">
                            <img src="assets/popup-images/projects/miguelt-3.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">ChocOnline</p>
                                <p id="project-bio">ChocOnline foi um projeto na qual a proposta era criar a página para um E-commerce, no meu caso, foi feito um E-commerce de chocolates, que tem 4 páginas, a Home, Sobre, Produtos e Contato.</p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, seu diferencial é o uso de variáveis na URL na página para facilitar o processo de ler os produtos. As principais dificuldades que tive com a criação desse projeto foi esse sistema de ler variáveis, e o banner da página inicial, precisei pesquisar bastante sobre para aprender a fazer.</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://programmermig.github.io/choconline/index.html" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/ProgrammerMig/choconline" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                    </div>
                </div>
        `
    } else if (app == "raissalara"){
        popup_name.innerText = 'Raissa Lara' + ' - Portfólio'
    } else if (app == "nayaratavares"){
        popup_name.innerText = 'Nayara Tavares' + ' - Portfólio'
    } else if (app == "miguelsampaio"){
        popup_name.innerText = 'Miguel Sampaio' + ' - Portfólio'
    } else if (app == "lucasdemarco"){
        popup_name.innerText = 'Lucas de Marco' + ' - Portfólio'
    }
}

function closepopup(){
    popup.classList.add('hidden')
    popup.classList.remove('shown')
}
