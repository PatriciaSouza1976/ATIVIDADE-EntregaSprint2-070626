document.addEventListener('DOMContentLoaded', () => {
    renderizarTags();
});

const inputTag = document.getElementById('input-tag');
const btnAddTag = document.getElementById('btn-add-tag');
const pesquisaTag = document.getElementById('pesquisa-tag');

btnAddTag.addEventListener('click', adicionarTag);
pesquisaTag.addEventListener('input', renderizarTags);



// =========================
// CREATE
// =========================
function adicionarTag() {

    const nomeTag = inputTag.value.trim();

    if (nomeTag === '') {
        alert('Digite uma tag válida.');
        return;
    }

    let tags = JSON.parse(localStorage.getItem('upcash_tags')) || [];

    const tagExiste = tags.some(
        tag => tag.nome.toLowerCase() === nomeTag.toLowerCase()
    );

    if (tagExiste) {
        alert('Essa tag já foi cadastrada.');
        return;
    }

    const novaTag = {
        id: Date.now(),
        nome: nomeTag,
        contador: 0
    };

    tags.push(novaTag);

    localStorage.setItem('upcash_tags', JSON.stringify(tags));

    inputTag.value = '';

    renderizarTags();
}



// =========================
// READ
// =========================
function renderizarTags() {

    const listaTags = document.getElementById('lista-tags');
    listaTags.innerHTML = '';

    let tags = JSON.parse(localStorage.getItem('upcash_tags')) || [];

    const textoPesquisa = pesquisaTag.value.toLowerCase();

    tags = tags.filter(tag =>
        tag.nome.toLowerCase().includes(textoPesquisa)
    );

    const tituloTags = document.getElementById('titulo-tags');
    tituloTags.innerText = `Minhas Tags (${tags.length})`;

    if (tags.length === 0) {
        listaTags.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-tags"></i>
                <p>Nenhuma tag cadastrada.</p>
                <span>Crie sua primeira tag personalizada.</span>
            </div>
        `;
        return;
    }

    tags.forEach(tag => {

        const tagElemento = document.createElement('div');
        tagElemento.className = 'tag-item';

        tagElemento.innerHTML = `
            <span>
                #${tag.nome}
                (${tag.contador})
            </span>

            <div>
                <button onclick="editarTag(${tag.id})">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button onclick="deletarTag(${tag.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        listaTags.appendChild(tagElemento);
    });
}



// =========================
// DELETE
// =========================
function deletarTag(id) {

    let tags = JSON.parse(localStorage.getItem('upcash_tags')) || [];

    const confirmar = confirm("Tem certeza que deseja excluir esta tag?");
    if (!confirmar) return;

    tags = tags.filter(tag => tag.id !== id);

    localStorage.setItem('upcash_tags', JSON.stringify(tags));

    renderizarTags();
}



// =========================
// UPDATE
// =========================
function editarTag(id) {

    let tags = JSON.parse(localStorage.getItem('upcash_tags')) || [];

    const tag = tags.find(tag => tag.id === id);

    const novoNome = prompt('Editar nome da tag:', tag.nome);

    if (!novoNome || novoNome.trim() === '') return;

    const nomeDuplicado = tags.some(
        t =>
            t.nome.toLowerCase() === novoNome.toLowerCase() &&
            t.id !== id
    );

    if (nomeDuplicado) {
        alert('Já existe uma tag com esse nome.');
        return;
    }

    tag.nome = novoNome.trim();

    localStorage.setItem('upcash_tags', JSON.stringify(tags));

    renderizarTags();
}