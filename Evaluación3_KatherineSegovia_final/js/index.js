const seleccion = document.querySelector('.color-select');
const imagen = document.querySelector('.imagen img');
const tallas = document.querySelector('.tallas');
const cantidad = document.querySelector('.cantidad');
const radio = document.querySelectorAll('input[name="inlineRadioOptions"]');
const agregar = document.querySelector('.agregar .carrito');
const tabla = document.querySelector('.oculto.tienda table');
const comprar = document.querySelector('.btn.btn-primary.comprar');
const continuar = document.querySelector('.btn.btn-secondary.continuar');
console.log(continuar)

const detalleColor = document.querySelector('.oculto.tienda table .color');
const detalleTalla = document.querySelector('.oculto.tienda table .talla');
const detallePrecio = document.querySelector('.oculto.tienda table .precio');
const detalleValorEntrega = document.querySelector('.oculto.tienda table .entrega-valor');
const detalleDatosEntrega = document.querySelector('.oculto.tienda table .entrega-datos');
const detalleTotal = document.querySelector('.oculto.tienda table .total');



const textoColor = document.querySelector('.color');
const textoSize = document.querySelector('.size span');
const textoCantidad = document.querySelector('.cantidad span');
const textoAgregar = document.querySelector('.agregar span');

const oculto = document.querySelector('.oculto');

const valorBase = 20000;

const producto = {color: 'blanco', talla: 22, cantidad: 1, valor: valorBase}


document.addEventListener('DOMContentLoaded', ()=>{
    calculoValor('blanco', 22, 1)
})

continuar.addEventListener('click', ()=>{
    radio.forEach((node) => {
        if(node.checked){
            if(node.id === 'domicilio'){
                const tienda = document.querySelector('.oculto.tienda');
                const domicilio = document.querySelector('.oculto.domicilio');
                const dir = document.querySelector('#exampleInputDireccion1');

                detalleValorEntrega.textContent = 4000;
                detalleTotal.textContent = producto.valor + 4000;
                detalleDatosEntrega.textContent = dir.value;
                tienda.style.display = "block";
                domicilio.style.display = "none";

                comprar.style.display = "block";
                continuar.style.display = "none";
            }
        }
    })
})

agregar.addEventListener('click', () => {
    detalleColor.textContent = producto.color;
    detalleTalla.textContent = producto.talla;    
    detallePrecio.textContent = producto.valor;
    detalleDatosEntrega.textContent = 'Local';
    detalleTotal.textContent = producto.valor;

    radio.forEach((node) => {
        if(node.checked){
            const tienda = document.querySelector('.oculto.tienda');
            const domicilio = document.querySelector('.oculto.domicilio');
            if(node.id === 'tienda'){
                detalleValorEntrega.textContent = 0;
                tienda.style.display = "block";
                domicilio.style.display = "none";

                comprar.style.display = "block";
                continuar.style.display = "none";
            }
            if(node.id === 'domicilio'){
                detalleValorEntrega.textContent = 4000;
                detalleTotal.textContent = producto.valor + 4000;
                tienda.style.display = "none";
                domicilio.style.display = "block";

                comprar.style.display = "none";
                continuar.style.display = "block";
            }
        }
    })
})

seleccion.addEventListener('click', (data) => {
    producto.color = data.target.id.trim().toLocaleLowerCase();
    switch (data.target.id) {
        case 'blanco':
            imagen.src = './img/Zblanca3.jpg'
            textoColor.style.color = '#000000';
            textoColor.textContent = 'Color | Blanco';
            calculoValor('blanco', 22)
            break;
        case 'negro':
            imagen.src = './img/Znegra2.jpg';
            textoColor.style.color = '#000000';
            textoColor.textContent = 'Color | Negro';
            calculoValor('negro', 22)
            break;
        case 'rojo':
            imagen.src = './img/Zroja3.jpg';
            textoColor.style.color = '#ff0000';
            textoColor.textContent = 'Color | Rojo'
            calculoValor('rojo', 22)
            break;
        default:
            break;
    }
})

tallas.addEventListener('click', (data) => {
    producto.talla = data.target.innerText;
    calculoValor(producto.color, producto.talla);
    textoSize.textContent = data.target.innerText;
})

cantidad.addEventListener('click', (data) => {
    if(data.target.id === 'mas'){
        textoCantidad.textContent++;
        calculoValor(producto.color, producto.talla, textoCantidad.textContent );
    }
    if(data.target.id === 'menos'){
        if(textoCantidad.textContent > 0){
            textoCantidad.textContent--;
            calculoValor(producto.color, producto.talla, textoCantidad.textContent);
        }
    }
})


/*
centímetros	      blanco	negro	rojo
22 cm   a 25 cm	  $ 0	    $ 9000	$ 0
25.5 cm a 27 cm	  $ 4000	$ 13000	$ 16000
27.5 cm a 29.5 cm $ 6000	$ 17000	$ 19000
*/

function calculoValor(color, talla, multiplicador = 1){
    textoSize.textContent = talla;
    textoCantidad.textContent = multiplicador;
    let valorFinal = valorBase;
    if(talla >= 22 && talla <= 25){
        switch (color){
        case 'negro':
            valorFinal = valorBase + 9000;
            break;
        }

    }
    if(talla > 25 && talla <= 27){
        switch (color){
            case 'negro':
                valorFinal = valorBase + 13000;
                break;
            case 'blanco':
                valorFinal = valorBase + 4000;
                break;
            case 'rojo':
                valorFinal = valorBase + 16000;
                break;
        }
    }
    if(talla > 27 && talla <= 29.5){
        switch (color){
            case 'negro':
                valorFinal = valorBase + 17000;
                break;
            case 'blanco':
                valorFinal = valorBase + 6000;
                break;
            case 'rojo':
                valorFinal = valorBase + 19000;
                break;
        }
    }
    producto.cantidad = multiplicador;
    producto.color = color;
    producto.talla = talla;
    producto.valor = valorFinal * multiplicador;
    textoAgregar.textContent = valorFinal * multiplicador;
}