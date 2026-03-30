let input = document.querySelector("input")
let p = document.querySelector("p")

function resultado() {
    let valor = Number(input.value)

    if(valor < 0 || valor > 10){
        document.querySelector(".texto").innerHTML = `O valor deve estar entre 0 e 10`
        p.classList.add("erro")
        p.classList.remove("positivo")
        return
    }
    if(valor >= 7){
        document.querySelector(".texto").innerHTML = `Parabéns você passou com nota ${valor}`
        p.classList.add("positivo")
        p.classList.remove("erro")
    }
    else{
        document.querySelector(".texto").innerHTML = `Sua nota de ${valor} não foi suficiente para passar`
        p.classList.add("erro")
        p.classList.remove("positivo")
    }
}