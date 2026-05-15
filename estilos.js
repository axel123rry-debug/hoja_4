let int=document.getElementById("in")
let b=document.getElementById("b")
let caja=document.getElementById("caja")
let arreglo=[]

b.addEventListener("click", suma)

function suma(){
    const objeto={
        r:int.value,
    }
  arreglo.push(objeto)


   caja.innerHTML = caja.innerHTML + `<div>
    <p>${objeto.r}</p>
    
    </div>`
}