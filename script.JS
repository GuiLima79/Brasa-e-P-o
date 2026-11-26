let cart = [], count = 0;

function addCart(name, price) {
    cart.push({ name, price });
    count++;
    document.querySelector('#count').textContent = count;
    toast(`${name} adicionado ao carrinho!`);
}

function toast(msg) {
    let t = document.querySelector('#toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
}

function showCart() {
    if (!cart.length) {
        toast('Seu carrinho está vazio.');
        return;
    }

    let total = cart.reduce((s, i) => s + i.price, 0);

    alert(
        'Seu pedido:\n' +
        cart.map(i => i.name + ' — R$ ' + i.price.toFixed(2).replace('.', ',')).join('\n') +
        '\n\nTotal: R$ ' + total.toFixed(2).replace('.', ',')
    );
}

// Filtro das categorias
document.querySelectorAll('.category').forEach(c => {
    c.addEventListener('click', () => {

        // Remove seleção anterior
        document.querySelectorAll('.category').forEach(x => {
            x.classList.remove('selected');
        });

        // Seleciona categoria clicada
        c.classList.add('selected');

        let cat = c.dataset.category;

        // Mostra apenas os produtos da categoria selecionada
        document.querySelectorAll('.product').forEach(p => {
            if (p.dataset.cat === cat) {
                p.style.display = 'block';
            } else {
                p.style.display = 'none';
            }
        });

        // Desce até o cardápio
        document.querySelector('#cardapio').scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Aplica a categoria selecionada ao abrir a página
const initialCategory = document.querySelector('.category.selected');

if (initialCategory) {
    const cat = initialCategory.dataset.category;

    document.querySelectorAll('.product').forEach(p => {
        p.style.display = p.dataset.cat === cat ? 'block' : 'none';
    });
}