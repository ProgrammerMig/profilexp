horas = document.getElementById('horas')
const popup = document.getElementById('popup-structure')
popup_name = document.getElementById('popup-name')
popup_icon = document.getElementById('popup-icon')

setInterval(() => {
    hoje = new Date()

    horaAtual = String(hoje.getHours()).padStart(2, "0")
    minAtual = String(hoje.getMinutes()).padStart(2, "0")
    horas.innerText = `${horaAtual}:${minAtual}`
}, 500)

function openpopup(pessoa){
    popup.classList.add('shown')
    popup.classList.remove('hidden')

    popup_icon.src = `assets/apps/${pessoa}.png`

    if(pessoa == "sofiaarruda"){
        popup_name.innerText = 'Sofia Arruda' + ' - Portfólio'
    } else if (pessoa == "miguelthomas"){
        popup_name.innerText = 'Miguel Thomas' + ' - Portfólio'
    } else if (pessoa == "raissalara"){
        popup_name.innerText = 'Raissa Lara' + ' - Portfólio'
    } else if (pessoa == "nayaratavares"){
        popup_name.innerText = 'Nayara Tavares' + ' - Portfólio'
    } else if (pessoa == "miguelsampaio"){
        popup_name.innerText = 'Miguel Sampaio' + ' - Portfólio'
    } else if (pessoa == "lucasdemarco"){
        popup_name.innerText = 'Lucas de Marco' + ' - Portfólio'
    }
}

function closepopup(){
    popup.classList.add('hidden')
    popup.classList.remove('shown')
}
