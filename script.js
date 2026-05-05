const itens = document.getElementById('menuList');
const burguer = document.getElementById('burguer');
burguer.addEventListener('click', clickList);

function clickList() {

    if (itens.style.display == 'block') {
        itens.style.display = 'none'
    } else {
        itens.style.display = 'block'
    }
}

window.addEventListener('resize', mudarTamanho);

function mudarTamanho() {
    if (window.innerWidth >= 768) {
        itens.style.display = 'block';
    } else {
        itens.style.display = 'none'
    }
}

mudarTamanho();

