function sortear(){
    event.preventDefault()
    let inicio = Number(document.getElementById('num_inicial').value)
    let final = Number(document.getElementById('num_Final').value)
    // alert('inicial:' + inicio + ' final: ' + final)
    let num_sorteado = Math.floor(Math.random() * (final - inicio)) + inicio
// alert(num_sorteado)

document.getElementById('sorteado').innerHTML =
'Número Sorteado' + num_sorteado

}