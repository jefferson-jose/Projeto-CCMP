// --- BASE DE DADOS ATUALIZADA (Agora com Fotos reais de comércio) ---
let comercios = [
    { id: 0, nome: "Hortifrúti da Terra", porte: "pequeno", foto: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500", descricao: "Frutas, legumes e verduras orgânicas direto de produtores locais. Tudo fresco, selecionado e higienizado para o seu dia a dia render mais saúde.", endereco: "Rua Principal, 105", contato: "11911110001" },
    { id: 1, nome: "Barbearia Vintage Club", porte: "pequeno", foto: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500", descricao: "Corte de cabelo clássico e moderno, barba feita com toalha quente e navalha, além de uma cerveja artesanal trincando de gelada.", endereco: "Av. Central, 420", contato: "11911110002" },
    { id: 2, nome: "Padaria Bella Massa", porte: "pequeno", foto: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500", descricao: "Pães artesanais crocantes de fermentação natural (Levain), doces finos franceses e bolos caseiros quentinhos todo final de tarde.", endereco: "Rua das Flores, 78", contato: "11911110003" },
    { id: 3, nome: "PetShop Amigo Fiel", porte: "pequeno", foto: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500", descricao: "Estética animal com banho e tosa especializado, hidratação de pelagem, rações premium nacionais e importadas e acessórios.", endereco: "Al. das Nações, 14", contato: "11911110004" },
    { id: 4, nome: "Oficina Mecânica Precision", porte: "pequeno", foto: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=500", descricao: "Manutenção preventiva completa, troca de freios, suspensão, alinhamento 3D e injeção eletrônica com laudo computadorizado ágil.", endereco: "Rua do Ferroviário, 500", contato: "11911110005" },
    { id: 5, nome: "Estúdio Zen Pilates", porte: "pequeno", foto: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500", descricao: "Aulas personalizadas e dinâmicas de pilates de aparelho e solo para melhoria da flexibilidade, postura e eliminação de dores crônicas.", endereco: "Av. Perimetral, 88 - Sala 3", contato: "11911110006" },
    { id: 6, nome: "Ateliê Costura Fina", porte: "pequeno", foto: "https://images.unsplash.com/photo-1524292332606-07544b7f36d3?w=500", descricao: "Ajustes de roupas finas e casuais, alta costura sob medida, vestidos de festa e reformas profundas em peças complexas de couro.", endereco: "Rua Santa Luzia, 23", contato: "11911110007" },
    { id: 7, nome: "Livraria & Café Saber", porte: "pequeno", foto: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500", descricao: "Espaço cultural aconchegante com títulos literários independentes, cafés especiais do sul de minas e estações completas para coworking.", endereco: "Praça da Matriz, 45", contato: "11911110008" },

    { id: 8, nome: "Hipermercado Maxxi", porte: "grande", foto: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500", descricao: "O maior estoque de mantimentos e insumos comerciais da região com preços imbatíveis para compras em atacado e varejo.", endereco: "Rodovia Sul, Km 12", contato: "1140041001" },
    { id: 9, nome: "Lojas Progresso S/A", porte: "grande", foto: "https://images.unsplash.com/photo-1601599561234-f916c522c544?w=500", descricao: "Eletrodomésticos, tecnologia, smartphones de última geração, móveis e utilidades domésticas com parcelamento facilitado.", endereco: "Av. Comercial, 1200", contato: "1140041002" },
    { id: 10, nome: "Centro Médico Saúde Total", porte: "grande", foto: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500", descricao: "Complexo hospitalar privado e clínica integrada com atendimento em mais de 25 especialidades médicas e exames laboratoriais.", endereco: "Av. dos Estados, 800", contato: "1140041003" },
    { id: 11, nome: "Mega Academia IronFit", porte: "grande", foto: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500", descricao: "Estrutura premium gigante com equipamentos de ponta, piscina semiolímpica aquecida, grade completa de spinning e lutas.", endereco: "Rua Olimpíadas, 300", contato: "1140041004" },
    { id: 12, nome: "Shopping Bairro Center", porte: "grande", foto: "https://images.unsplash.com/photo-1569058242252-623df46b5025?w=500", descricao: "Praça de alimentação gastronômica completa, 4 salas de cinema de última geração e mais de 100 lojas multimarcas nacionais.", endereco: "Av. Marginal Direita, 4500", contato: "1140041005" },
    { id: 13, nome: "Auto Shopping Nações", porte: "grande", foto: "https://images.unsplash.com/photo-1562141961-b5d1852de29a?w=500", descricao: "O maior centro de concessionárias multimarcas automotivas reunidas da cidade com centenas de veículos novos e seminovos.", endereco: "Av. Industrial, 2100", contato: "1140041006" },
    { id: 14, nome: "Construtora Alfa Engenharia", porte: "grande", foto: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500", descricao: "Sede corporativa administrativa do maior grupo de incorporações imobiliárias e residenciais do estado. Plantão de vendas físico.", endereco: "Al. Rio Negro, 950", contato: "1140041007" },
    { id: 15, nome: "Universidade UniFuturo", porte: "grande", foto: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500", descricao: "Campus universitário tecnológico integrado com mais de 40 cursos de graduação reconhecidos, pós-graduação e hubs de inovação.", endereco: "Av. Universitária, 10", contato: "1140041008" }
];

// --- GERENCIADOR DE ABAS (TABS) ---
const botoesAbas = document.querySelectorAll('.tab-link');
const paineisAbas = document.querySelectorAll('.tab-panel');

botoesAbas.forEach(botao => {
    botao.addEventListener('click', () => {
        const idAbaAlvo = botao.getAttribute('data-tab');
        botoesAbas.forEach(b => b.classList.remove('active'));
        paineisAbas.forEach(p => p.classList.remove('active'));

        botao.classList.add('active');
        document.getElementById(idAbaAlvo).classList.add('active');

        if (['todos', 'pequenos', 'grandes'].includes(idAbaAlvo)) {
            renderizarVitrine();
        }
    });
});

// --- RENDERIZAR CARDS COM DETALHE DE CLIQUE ---
function renderizarVitrine() {
    const gridTodos = document.getElementById('grid-todos');
    const gridPequenos = document.getElementById('grid-pequenos');
    const gridGrandes = document.getElementById('grid-grandes');

    if(gridTodos) gridTodos.innerHTML = "";
    if(gridPequenos) gridPequenos.innerHTML = "";
    if(gridGrandes) gridGrandes.innerHTML = "";

    comercios.forEach(comercio => {
        const rotuloPorte = comercio.porte === 'pequeno' ? 'Pequeno Negócio' : 'Grande Empresa';
        
        // Repare que adicionamos o evento 'onclick="abrirModal(${comercio.id})"' diretamente no card inteiro
        const estrutCardHTML = `
            <div class="card" onclick="abrirModal(${comercio.id})" style="cursor: pointer;">
                <div class="card-body">
                    <span class="badge ${comercio.porte}">${rotuloPorte}</span>
                    <h3 class="card-title">${comercio.nome}</h3>
                    <p class="card-desc">${comercio.descricao.substring(0, 100)}...</p>
                </div>
                <div class="card-footer">
                    <span>📍 Ver endereço completo...</span>
                </div>
            </div>
        `;

        if(gridTodos) gridTodos.innerHTML += estrutCardHTML;
        
        if(comercio.porte === 'pequeno' && gridPequenos) {
            gridPequenos.innerHTML += estrutCardHTML;
        } else if(comercio.porte === 'grande' && gridGrandes) {
            gridGrandes.innerHTML += estrutCardHTML;
        }
    });
}

// --- LOGICA DE FUNCIONAMENTO DO MODAL (POP-UP) ---
const modal = document.getElementById('comercioModal');
const btnFechar = document.getElementById('fecharModal');

function abrirModal(id) {
    // Procura o comércio correto pelo ID digitado
    const item = comercios.find(c => c.id === id);
    if(!item) return;

    // Preenche as informações dentro da estrutura oculta do modal
    document.getElementById('modalFoto').src = item.foto;
    document.getElementById('modalTitulo').innerText = item.nome;
    document.getElementById('modalDescricao').innerText = item.descricao;
    document.getElementById('modalEndereco').innerText = "📍 Endereço: " + item.endereco;
    document.getElementById('modalContato').innerText = "📞 Telefone: " + item.contato;
    
    // Configura o botão do WhatsApp com link real
    const limpaContato = item.contato.replace(/\D/g, ''); // Deixa apenas os números
    document.getElementById('modalWhatsBtn').href = `https://wa.me/55${limpaContato}?text=Olá,%20vi%20seu%20comércio%20no%20ConectaBairro!`;

    // Configura a etiqueta do modal
    const badge = document.getElementById('modalBadge');
    badge.innerText = item.porte === 'pequeno' ? 'Pequeno Negócio' : 'Grande Empresa';
    badge.className = `badge ${item.porte}`; // Altera a cor dinamicamente

    // Adiciona a classe que faz o modal surgir na tela
    modal.classList.add('active');
}

// Evento para fechar ao clicar no "X"
btnFechar.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Evento para fechar se clicar na parte escura fora do modal
modal.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.classList.remove('active');
    }
});

// --- ENVIAR DO FORMULÁRIO ---
document.getElementById('formCadastro').addEventListener('submit', function(e) {
    e.preventDefault();

    const novoComercio = {
        id: comercios.length + 1,
        nome: document.getElementById('nome').value,
        porte: document.getElementById('porte').value,
        foto: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500",
        contato: document.getElementById('contato').value,
        endereco: document.getElementById('endereco').value,
        descricao: document.getElementById('descricao').value
    };

    // Adiciona na vitrine
    comercios.unshift(novoComercio);

    // Envia para a planilha
    fetch("https://script.google.com/macros/s/AKfycbzP8SIuel4YXNzzPgSviE3dD8KKicP-FqTkMWowfazbb1sG0PwU4S6DfgiOAjKaqAe9/exec", {
        method: "POST",
        body: JSON.stringify({
            nome: novoComercio.nome,
            porte: novoComercio.porte,
            contato: novoComercio.contato,
            endereco: novoComercio.endereco,
            descricao: novoComercio.descricao
        })
    })
    .then(response => response.text())
    .then(data => {
        alert("Cadastro realizado com sucesso!");
        console.log(data);

        renderizarVitrine();
        this.reset();
        document.querySelector('.tab-link[data-tab="todos"]').click();
    })
    .catch(error => {
        console.error(error);
        alert("Erro ao enviar os dados.");
    });
});

// Inicia o sistema exibindo os cards
renderizarVitrine();
function enviar (){

const dados = {
    nome: document.getElementById('nome').value,
    porte: document.getElementById('porte').value,
    contato: document.getElementById('contato').value,
    endereco: document.getElementById('endereco').value,
    descricao: document.getElementById('descricao').value
}

;

fetch("https://script.google.com/macros/s/AKfycbzP8SIuel4YXNzzPgSviE3dD8KKicP-FqTkMWowfazbb1sG0PwU4S6DfgiOAjKaqAe9/exec", {
    method: "POST",
    body: JSON.stringify(dados)
})
.then(res=> res.text ())
.then(resposta => {
    alert('dados enviados com sucesso');
    console.log(resposta);
});
}
