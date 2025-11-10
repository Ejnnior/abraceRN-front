const inputPesquisa = document.getElementById('inputPesquisa'); 
const selectCategoria = document.getElementById('selectCategoria'); 
const selectTipo = document.getElementById('selectTipo'); 
const selectTamanho = document.getElementById('selectTamanho'); 


const app = {
    async inicializar() {

        selectCategoria.addEventListener('change', async () => {
            // Primeiro, atualiza o dropdown de Tipo
            await this.atualizarDropdownTipos(); 
            // Depois, filtra os itens
            await this.carregarItens(0, 10);
        });
        
        inputPesquisa.addEventListener('input', () => this.carregarItens(0, 10));
        selectTipo.addEventListener('change', () => this.carregarItens(0, 10));
        selectTamanho.addEventListener('change', () => this.carregarItens(0, 10));

        // Carrega os dados quando a página abre
        await this.carregarItens(0, 10); 
    },


    async atualizarDropdownTipos() {
        const categoriaSelecionada = selectCategoria.value; 

        // Limpa o dropdown de Tipo e o desabilita
        selectTipo.innerHTML = '<option value="">Todos os tipos</option>';
        selectTipo.disabled = true;


        if (categoriaSelecionada) {
            try {

                const tipos = await apiService.buscarTiposPorCategoria(categoriaSelecionada.toUpperCase());
                
                // Adiciona os novos tipos ao dropdown
                tipos.forEach(tipo => {
                    const option = new Option(tipo, tipo);
                    selectTipo.add(option);
                });
                
                // Habilita o dropdown de Tipo
                selectTipo.disabled = false;

            } catch (error) {
                console.error("Erro ao atualizar dropdown de tipos:", error);
            }
        }
    },

    async carregarItens(page = 0, size = 10) {
        try {
            // Monta o objeto de filtros com os 4 valores 
            const filtros = {
                pesquisa: inputPesquisa.value,
                categoria: selectCategoria.value,
                tipo: selectTipo.value, 
                tamanho: selectTamanho.value
            };

            // Chama a API 
            const data = await apiService.localizarItens(filtros, page, size); 
            
            preencherTabela(data); 
            atualizarPaginacao(data); 
        } catch (error) {
            console.error("Erro ao carregar itens:", error);
        }
    }
};

// Inicia o app
document.addEventListener('DOMContentLoaded', () => app.inicializar());