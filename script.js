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
        popup_body.innerHTML = `                <!-- Profile é pra colocar suas informações! -->
                <div id="profile">
                    <!-- Sua foto de perfil aqui -->
                    <img src="assets/popup-images/pfps/sofiapfp.jpeg" id="profile-picture" alt="pfp">

                    <!-- Nessa div que tem as informações. -->
                    <div style="text-align: left;">
                        <!-- Nome completo -->
                        <h3 id="profile-name">Sofia Arruda da Silva</h3>

                        <!-- Colocar o que gosta de estudar e por que estuda (na área de programação) -->
                        <p id="profile-bio">Estudo programação para mergulhar no mar de possibilidades que o T.I proporciona profissionalmente</p>
                        <p id="profile-bio">Gosto de trabalhar com JavaScript e Banco de dados focando no back-end</p>

                        <!-- Nessa div é pra colocar o github e o e-mail da escola -->
                        <div id="socials">
                            <div id="social">
                                <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                    <!-- MUDA A HREF! -->
                                    <a href="https://github.com/s0fiaArruda" target="_blank">
                                        <img src="assets/github-icon.png" id="social-icon">
                                    </a>
                                    <!-- NOME DO PERFIL -->
                                    <p>s0fiaArruda</p>
                                </div>
                                <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                    <img src="assets/gmail.png" id="social-icon">
                                    <!-- SEU E-MAIL DA ESCOLA -->
                                    <p>sofia.silva53@aluno.cps.sp.gov.br</p>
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
                            <img src="assets/popup-images/projects/sofia1.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">Cup's Store Simulator</p>
                                <p id="project-bio">Cup's Store Simulator é um simulador de loja de cupcakes, onde os clientes chegam ao balção e você deve escolher a opção correta, assim conseguindo pontos</p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, com Cup's Store Simulator, Melhorei muito meu conhecimento em javaScript e meu raciocinio lógico, além das habilidades de pesquisa e compreenção sobre novos blocos de código</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://s0fiaarruda.github.io/trabalhoIW/projeto-cupcake/" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/s0fiaArruda/trabalhoIW/tree/main" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                        <hr id="project-hr">
                        <div id="project">
                            <img src="assets/popup-images/projects/sofia2.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">FACE official Website</p>
                                <p id="project-bio"> FACE official Website é um projeto que sua caracteristica principal era uma contagem regressiva de dias, A base do projeto era um show, e o stie era um site de informações com compra de ingresso </p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, com ele, aprendi a fazer um site completamente responsivo e a manipulação de elementos do CSS além do próprio cronômetro </p>
                                <a href="https://s0fiaarruda.github.io/trabalhocontador/" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/s0fiaArruda/trabalhocontador/" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                        <hr id="project-hr">
                        <div id="project">
                            <img src="assets/popup-images/projects/sofia3.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">Sebo</p>
                                <p id="project-bio">Sebo foi um projeto com a proposta de fazer um e-commerce. no meu caso utilizaei da ideia de um sebo/livraria para cumprir a proposta</p>
                                <p id="project-bio">No projeto, foram utilizados HTML e CSS. A coisa mais interessante do projeto é o banner que foi feito inteiramente no css do projeto. com isso descobri novas fontes de auxilio e novas formas de deixar o site mais bonito e bem estruturado</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://github.com/s0fiaArruda/projeto-cebo" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/s0fiaArruda/projeto-cebo" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                    </div>
                </div>`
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
        popup_body.innerHTML = `
                <!-- Profile é pra colocar suas informações! -->
    <div id="profile">
        <!-- Sua foto de perfil aqui -->
        <img src="assets/popup-images/pfps/RaissaLara.jpg" id="profile-picture" alt="pfp">

        <!-- Nessa div que tem as informações. -->
        <div style="text-align: left;">
            <!-- Nome completo -->
            <h3 id="profile-name">Raissa Lara Moura Machado</h3>

            <!-- Colocar o que gosta de estudar e por que estuda (na área de programação) -->
            <p id="profile-bio">Estudo sobre esse por interesse em saber como funciona os códigos por trás dos sites.</p>
            <p id="profile-bio">Gosto de pensar na parte de design do site.</p>

            <!-- Nessa div é pra colocar o github e o e-mail da escola -->
            <div id="socials">
                <div id="social">
                    <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                        <!-- MUDA A HREF! -->
                        <a href="https://github.com/raiCSSa-23" target="_blank">
                            <img src="assets/github-icon.png" id="social-icon">
                        </a>
                        <!-- NOME DO PERFIL -->
                        <p>raiCSSa-23</p>
                    </div>
                    <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                        <img src="assets/gmail.png" id="social-icon">
                        <!-- SEU E-MAIL DA ESCOLA -->
                        <p>raissa.machado@aluno.cps.sp.gov.br</p>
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
                <img src="assets/popup-images/projects/raissa-1.png" id="project-thumbnail">
                <!-- INFORMAÇÕES DO PROJETO -->
                <div id="project-info">
                    <p id="project-name">SoundWave</p>
                    <p id="project-bio">SoundWave é um website que divulga informações de um festival musical fictício com o mesmo nome. Este festival é inspirado em eventos que combinam música, diversão e atividades na água, proporcionando uma experiência descontraída e interativa ao público.</p>
                    <p id="project-bio">Foram utilizadas as linguagens HTML, CSS e JavaScript para a criação dese site.</p>
                    <!-- Botão que leva pro site, mude a href! -->
                    <a href="https://raicssa-23.github.io/soundwave-projeto/" target="_blank" id="project-btn">Visite a
                        página!</a>
                    <!-- Botão que leva pro repositório, mude a href! -->
                    <a href="https://github.com/raiCSSa-23/soundwave-projeto" target="_blank" id="project-btn">Repositório
                        GitHub</a>
                </div>
            </div>
            <hr id="project-hr">
            <div id="project">
                <img src="assets/popup-images/projects/raissa-2.png" id="project-thumbnail">
                <!-- INFORMAÇÕES DO PROJETO -->
                <div id="project-info">
                    <p id="project-name">Polígrafo</p>
                    <p id="project-bio">Este projeto é uma simulação de um poliígrafo.</p>
                    <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript.</p>
                    <!-- Botão que leva pro site, mude a href! -->
                    <a href="https://raicssa-23.github.io/projeto-poligrafo/" target="_blank" id="project-btn">Visite a
                        página!</a>
                    <!-- Botão que leva pro repositório, mude a href! -->
                    <a href="https://github.com/raiCSSa-23/projeto-poligrafo" target="_blank" id="project-btn">Repositório
                        GitHub</a>
                </div>
            </div>
            <hr id="project-hr">
            <div id="project">
                <img src="assets/popup-images/projects/raissa-3.png" id="project-thumbnail">
                <!-- INFORMAÇÕES DO PROJETO -->
                <div id="project-info">
                    <p id="project-name">VivaFruta</p>
                    <p id="project-bio">VivaFruta é um site criado no intuito de ser um E-commerce de hortifruti.</p>
                    <p id="project-bio">Foram utilizados HTML, CSS e JavaScript na criação do site.</p>
                    <!-- Botão que leva pro site, mude a href! -->
                    <a href="https://raicssa-23.github.io/vivafruta-projeto/" target="_blank"
                        id="project-btn">Visite a página!</a>
                    <!-- Botão que leva pro repositório, mude a href! -->
                    <a href="https://github.com/raiCSSa-23/vivafruta-projeto" target="_blank" id="project-btn">Repositório
                        GitHub</a>
                </div>
            </div>
        </div>
    </div>`
    } else if (app == "nayaratavares"){
        popup_name.innerText = 'Nayara Tavares' + ' - Portfólio'
        popup_body.innerHTML = `
        <!-- Profile é pra colocar suas informações! -->
            <div id="profile">
                <!-- Sua foto de perfil aqui -->
                <img src="assets/popup-images/pfps/Nayara.png" id="profile-picture" alt="pfp">
                <!-- Nessa div que tem as informações. -->
                <div style="text-align: left;">
                    <!-- Nome completo -->
                    <h3 id="profile-name">Nayara Tavares Nascimento</h3>
                    <!-- Colocar o que gosta de estudar e por que estuda (na área de programação) -->
                    <p id="profile-bio">Estudo programação por ser um mercado promissor e por poder trabalhar com projetos de jogos no futuro.</p>
                    <p id="profile-bio">Tenho bastante interesse em Interface Web e em Hardware.</p>
                    <!-- Nessa div é pra colocar o github e o e-mail da escola -->
                    <div id="socials">
                        <div id="social">
                            <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                <!-- MUDA A HREF! -->
                                 <a href="https://github.com/Nayara3808" target="_blank">
                                    <img src="assets/github-icon.png" id="social-icon">
                                </a>
                                <!-- NOME DO PERFIL -->
                                <p>Nayara Tavares</p>
                            </div>
                            <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                <img src="assets/gmail.png" id="social-icon">
                                <!-- SEU E-MAIL DA ESCOLA -->
                                <p>nayara.nascimento01@aluno.cps.sp.gov.br</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <hr>
            <!-- Profile é pra colocar suas informações! -->
            <div id="profile">
                <!-- Sua foto de perfil aqui -->
                <img src="assets/popup-images/pfps/miguelsampaio.png" id="profile-picture" alt="pfp">
                <!-- Nessa div que tem as informações. -->
                <div style="text-align: left;">
                    <!-- Nome completo -->
                    <h3 id="profile-name">Nayara Tavares Nascimento</h3>
                    <!-- Colocar o que gosta de estudar e por que estuda (na área de programação) -->
                    <p id="profile-bio">Estudo programação por ser um mercado promissor e por poder trabalhar com projetos de jogos no futuro.</p>
                    <p id="profile-bio">Tenho bastante interesse em Interface Web e em Hardware.</p>
                    <!-- Nessa div é pra colocar o github e o e-mail da escola -->
                    <div id="socials">
                        <div id="social">
                            <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                <!-- MUDA A HREF! -->
                                 <a href="https://github.com/Nayara3808" target="_blank">
                                    <img src="assets/github-icon.png" id="social-icon">
                                </a>
                                <!-- NOME DO PERFIL -->
                                <p>Nayara3808</p>
                            </div>
                            <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                <img src="assets/gmail.png" id="social-icon">
                                <!-- SEU E-MAIL DA ESCOLA -->
                                <p>nayara.nascimento01@aluno.cps.sp.gov.br</p>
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
                        <img src="assets/popup-images/projects/Nayara1.png id="project-thumbnail">
                        <!-- INFORMAÇÕES DO PROJETO -->
                        <div id="project-info">
                            <p id="project-name"> Rousalie Boutique</p>
                            <p id="project-bio">
                            Rousalie Boutique é uma loja virtual de roupas que visa a elegância e autoestima de jovens mulheres.
                            </p>
                            <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript. Com Rousalie Boutique, eu pude compreender como se monta uma estrutura de uma loja virtual (ex.: Amazon, Mercado Livre, etc.), expandi também a minha compreensão á cerca da função de comentários de usuários, no caso, a principal função de todo o site.</p>
                            <!-- Botão que leva pro site, mude a href! -->
                            <a href="https://github.com/Nayara3808/Meus-projetos/tree/main/RousalieBoutique" target="_blank" id="project-btn">Visite a página!</a>
                            <!-- Botão que leva pro repositório, mude a href! -->
                            <a href="https://github.com/Nayara3808/Meus-projetos/tree/main/RousalieBoutique" target="_blank" id="project-btn">Repositório GitHub</a>
                        </div>
                    </div>
                    <hr id="project-hr">
                    <div id="project">
                        <img src="assets/popup-images/projects/Nayara2.png" id="project-thumbnail">
                        <!-- INFORMAÇÕES DO PROJETO -->
                        <div id="project-info">
                            <p id="project-name">HackGame</p>
                            <p id="project-bio">O HackGame é um jogo que simula um Hackeamento com perguntas de lógica e criptografia e matemática baseado em jogos como "Enigma Negro" e "Não Acredite nas Mentiras dele".</p>
                            <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript. Minhas principais dificuldades foram a transição de uma tela HTML para outra e as questões de lógica em si.</p>
                            <!-- Botão que leva pro site, mude a href! -->
                            <a href="https://github.com/Nayara3808/Meus-projetos/tree/main/HackGame" target="_blank" id="project-btn">Visite a página!</a>
                            <!-- Botão que leva pro repositório, mude a href! -->
                            <a href="https://github.com/Nayara3808/Meus-projetos/tree/main/HackGame" target="_blank" id="project-btn">Repositório GitHub</a>
                        </div>
                    </div>
                    <hr id="project-hr">
                    <div id="project">
                        <img src="assets/popup-images/projects/Nayara3.png" id="project-thumbnail">
                        <!-- INFORMAÇÕES DO PROJETO -->
                        <div id="project-info">
                            <p id="project-name">Projeto Contador Lunar</p>
                            <p id="project-bio">Esse projeto é um contador que conta quantos dias até o próximo Eclipse Lunar. Além de contar os dias, horas, minutos e segundos, o site, em seu pleno desenvolvimento, mandará um e-mail uma semana antes do evento (a data foi alterada, pois a data do último eclipse esse ano já passou).>
                            <!-- Botão que leva pro site, mude a href! -->
                            <a href="https://github.com/Nayara3808/Meus-projetos/tree/main/ProjContador" target="_blank" id="project-btn">Visite a página!</a>
                            <!-- Botão que leva pro repositório, mude a href! -->
                            <a href="https://github.com/Nayara3808/Meus-projetos/tree/main/ProjContador" target="_blank" id="project-btn">Repositório GitHub</a>
                        </div>
                    </div>
                </div>
            </div>`
    } else if (app == "miguelsampaio"){
        popup_name.innerText = 'Miguel Sampaio' + ' - Portfólio'
        popup_body.innerHTML = `
        <!-- Profile é pra colocar suas informações! -->
            <div id="profile">
                <!-- Sua foto de perfil aqui -->
                <img src="assets/popup-images/pfps/miguelsampaio.png" id="profile-picture" alt="pfp">
                <!-- Nessa div que tem as informações. -->
                <div style="text-align: left;">
                    <!-- Nome completo -->
                    <h3 id="profile-name">Miguel Silva Sampaio</h3>
                    <!-- Colocar o que gosta de estudar e por que estuda (na área de programação) -->
                    <p id="profile-bio">Estudo programação pois meu sonho é viver desenvolvendo games, afinal é minha paixão.</p>
                    <p id="profile-bio">Gosto de criar programas, interfaces e sites. Também tenho interesse em hardware.</p>
                    <!-- Nessa div é pra colocar o github e o e-mail da escola -->
                    <div id="socials">
                        <div id="social">
                            <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                <!-- MUDA A HREF! -->
                                <a href="https://github.com/MigSampaioDev" target="_blank">
                                    <img src="assets/github-icon.png" id="social-icon">
                                </a>
                                <!-- NOME DO PERFIL -->
                                <p>MigSampaioDev</p>
                            </div>
                            <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                <img src="assets/gmail.png" id="social-icon">
                                <!-- SEU E-MAIL DA ESCOLA -->
                                <p>miguel.sampaio@aluno.cps.sp.gov.br</p>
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
                        <img src="assets/popup-images/projects/miguels-1.png" id="project-thumbnail">
                        <!-- INFORMAÇÕES DO PROJETO -->
                        <div id="project-info">
                            <p id="project-name">The Game Buyers!</p>
                            <p id="project-bio">'The Game Buyers!' é, em suma, um projeto de uma loja virtual de jogos. Seu intuito é mostrar vários jogos (muitos dos quais que eu pessoalmente joguei/pretendo jogar)</p>
                            <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript. Com 'The Game Buyers', eu pude compreender como se monta uma estrutura de uma loja virtual (ex.: Amazon, Mercado Livre, etc.), expandi também a minha compreensão á cerca da função de comentários de usuários, no caso, a principal função de todo o aplicativo.</p>
                            <!-- Botão que leva pro site, mude a href! -->
                            <a href="https://migsampaiodev.github.io/projeto-game_buyers/" target="_blank" id="project-btn">Visite a página!</a>
                            <!-- Botão que leva pro repositório, mude a href! -->
                            <a href="https://github.com/MigSampaioDev/projeto-game_buyers" target="_blank" id="project-btn">Repositório GitHub</a>
                        </div>
                    </div>
                    <hr id="project-hr">
                    <div id="project">
                        <img src="assets/popup-images/projects/miguels-2.png" id="project-thumbnail">
                        <!-- INFORMAÇÕES DO PROJETO -->
                        <div id="project-info">
                            <p id="project-name">Project Force</p>
                            <p id="project-bio">Project Force é um site de minha autoria baseado em Star Wars - seu principal propósito é fazer o usuário responder algumas perguntas envolvendo ética/moralidade, assim decidindo qual seria a cor de seu sabre de luz caso fosse um Jedi/Sith na galáxia.</p>
                            <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript. Uma das minhas principais dificuldades foi alinhar as imagens do Yoda e o Palpatine na seção inicial, o que acabou falhando devido á resolução das duas imagens. Apesar disso, consegui aprender a fazer a máquina ler as respostas que cada usuário inseria usando JavaScript, no fim, eu me diverti bastante.</p>
                            <!-- Botão que leva pro site, mude a href! -->
                            <a href="https://migsampaiodev.github.io/mig_sampaio-project_force/" target="_blank" id="project-btn">Visite a página!</a>
                            <!-- Botão que leva pro repositório, mude a href! -->
                            <a href="https://github.com/MigSampaioDev/mig_sampaio-project_force" target="_blank" id="project-btn">Repositório GitHub</a>
                        </div>
                    </div>
                    <hr id="project-hr">
                    <div id="project">
                        <img src="assets/popup-images/projects/miguels-3.png" id="project-thumbnail">
                        <!-- INFORMAÇÕES DO PROJETO -->
                        <div id="project-info">
                            <p id="project-name">Projeto Kamurocho</p>
                            <p id="project-bio">Mais um projeto meu baseado em uma ficção do meu interesse - Projeto Kamurocho se trata de um site baseado na série de jogos Yakuza/Like a Dragon, aonde há um contador marcando o tempo até o início de um festival comemorando o aniversário da cidade de Kamurocho (a principal cidade onde o jogo se passa). Note que a contagem está zerada pois o período definido no código já se passou.</p>
                            <!-- Botão que leva pro site, mude a href! -->
                            <a href="https://migsampaiodev.github.io/projeto_festival-kamurocho/" target="_blank" id="project-btn">Visite a página!</a>
                            <!-- Botão que leva pro repositório, mude a href! -->
                            <a href="https://github.com/MigSampaioDev/projeto_festival-kamurocho" target="_blank" id="project-btn">Repositório GitHub</a>
                        </div>
                    </div>
                </div>
            </div>`
    } else if (app == "lucasdemarco"){
        popup_name.innerText = 'Lucas de Marco' + ' - Portfólio'
        popup_body.innerHTML = `
                <!-- Profile é pra colocar suas informações! -->
                <div id="profile">
                    <!-- Sua foto de perfil aqui -->
                    <img src="assets/popup-images/pfps/Lucasdemarco.jpg" id="profile-picture" alt="pfp">

                    <!-- Nessa div que tem as informações. -->
                    <div style="text-align: left;">
                        <!-- Nome completo -->
                        <h3 id="profile-name">Lucas Santos De Marcos</h3>

                        <!-- Colocar o que gosta de estudar e por que estuda (na área de programação) -->
                        <p id="profile-bio">Estudo programação porque gosto da área e tenho curiosidade sobre como são feitos os sites e jogos</p>
                        <p id="profile-bio">Estudo porque acho divertido e tenho o desejo de seguir na área</p>

                        <!-- Nessa div é pra colocar o github e o e-mail da escola -->
                        <div id="socials">
                            <div id="social">
                                <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                    <!-- MUDA A HREF! -->
                                    <a href="https://github.com/LucasDemarco-dev" target="_blank">
                                        <img src="assets/github-icon.png" id="social-icon">
                                    </a>
                                    <!-- NOME DO PERFIL -->
                                    <p>LucasDemarco-dev</p>
                                </div>
                                <div style="display: flex; flex-direction: row; align-items: center; gap: 15px">
                                    <img src="assets/gmail.png" id="social-icon">
                                    <!-- SEU E-MAIL DA ESCOLA -->
                                    <p>lucas.marcos@aluno.cps.sp.gov.br</p>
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
                            <img src="assets/popup-images/projects/LucasD1.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">Cine D.Mark</p>
                                <p id="project-bio">Site filmes criado para apaixonados por Cinema</p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, Na criação melhorei minha criatividade e raciocínio para solução de problemas</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://lucasdemarco-dev.github.io/Trabalho_CineD.Mark/index.html" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/LucasDemarco-dev/Trabalho_CineD.Mark" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                        <hr id="project-hr">
                        <div id="project">
                            <img src="assets/popup-images/projects/LucasD2.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">Samaritano</p>
                                <p id="project-bio">Samaritano é um projejo de simulação de um poligrafo e foi criado inspirado em 3 series de ficção cientifica (The Machine, Samaritan e Person of Interest)</p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, Com ele aprendi a fazer gráficos que se adaptam de acordo com suas respostas</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://lucasdemarco-dev.github.io/Poligrafo/" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/LucasDemarco-dev/Poligrafo" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                        <hr id="project-hr">
                        <div id="project">
                            <img src="assets/popup-images/projects/LucasD3.png" id="project-thumbnail">
                            <!-- INFORMAÇÕES DO PROJETO -->
                            <div id="project-info">
                                <p id="project-name">DM Emulators</p>
                                <p id="project-bio">Dm Emulators foi criado para pessoas que gostam de jogos mas não conseguem arcar com os preços q são muitas vezes exorbitantes</p>
                                <p id="project-bio">No projeto, foram utilizados HTML, CSS e JavaScript, Foi um trabalho colocou tudo o que aprendi em prática</p>
                                <!-- Botão que leva pro site, mude a href! -->
                                <a href="https://lucasdemarco-dev.github.io/DMEmulators/" target="_blank" id="project-btn">Visite a página!</a>
                                <!-- Botão que leva pro repositório, mude a href! -->
                                <a href="https://github.com/LucasDemarco-dev/DMEmulators" target="_blank" id="project-btn">Repositório GitHub</a>
                            </div>
                        </div>
                    </div>
                </div>
        `
    } else if (app == 'info'){
        popup_name.innerText = 'Informações'
        popup_body.innerHTML = `
                    <div style="display: flex; flex-direction: column; gap: 15px;">
                    <h2>Escola: ETEC Antônio Furlan</h2>
                    <h2>Curso: 2° ano - Informática</h2>
                    <h2>Componente: Interfaces Web II</h2>
                    <h2>Professora: Debora Paulo</h2>
                    <hr>
                    <h2>Integrantes do grupo</h2>
                    <div style="margin-left: 20px;">
                        <ul>
                            <li>Miguel Thomas dos Santos Cavalheiro</li>
                            <li>Miguel Silva Sampaio</li>
                            <li>Sofia Arruda da Silva</li>
                            <li>Lucas Santos de Marco</li>
                            <li>Raissa Lara Moura Machado</li>
                            <li>Nayara Tavares Nascimento</li>
                        </ul>
                    </div>
                    <hr>
                    <h2>Proposta do portfólio:</h2>
                    <p>Nossa ideia foi se inspirar na antiga interface do Windows XP para criar um portfólio mais interativo e dinâmico. Clique nos aplicativos para abrir um popup contendo breves informações nossas e sobre nossos melhores projetos desenvolvidos ao longo desse ano!</p>
                </div>
        `
    }
}

function closepopup(){
    popup.classList.add('hidden')
    popup.classList.remove('shown')
}
