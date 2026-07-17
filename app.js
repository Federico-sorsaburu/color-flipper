const boton =  document.querySelector('button')
const color = document.getElementById('color')
 
function generarColorHexAleatorio(){
    let digitos = '0123456789ABCDEF'
    let colorHex = "#"

    for ( let i = 0; i < 6; i++){
        let inidiceAleatorio = Math.floor(Math.random() * 16)
        colorHex += digitos[inidiceAleatorio]
    }
    return colorHex
}
boton.addEventListener('click', function() {
    let colorAleatorio = generarColorHexAleatorio()
    color.textContent = colorAleatorio;
    //actualizamos color de fondo 
    document.body.style.backgroundColor = colorAleatorio
    
} )

// boton.addEventListener('click', function() {
//     boton.innerText = "presionaste"
// })
