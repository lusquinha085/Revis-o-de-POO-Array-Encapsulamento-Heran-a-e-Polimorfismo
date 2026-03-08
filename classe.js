
    class Veiculos{
        #marca;
        #modelo;
        
        constructor(){
            this.#marca='';
            this.#modelo=''
        }

        get marca(){
            return this.#marca;
        }
        set marca(valor){
            this.#marca = valor;

        }
        get modelo(){
            return this.#modelo;
        }

        set modelo (valor){
            this.#modelo=valor;
        }

        mover(){
            return 'O veículo está se movendo'

        }
        exibirInfo(){
            return `Marca: ${this.#marca}, Modelo: ${this.#modelo}`
        }
    }

    class Carro extends Veiculos{
        #portas;
        constructor(){
            super();
            this.#portas = 2;
        }
        get portas(){
            return this.#portas;
        }
        set portas (quantidade){
            this.#portas=quantidade
        }
        mover(){
            return "O carro está dirigindo na estrada.";
        }
        
    }
    class Moto extends Veiculos{
        #cilindradas;
        constructor(){
            super();
            this.#cilindradas=0;
        }

        get cilindradas (){
            return this.#cilindradas;
        }
        set cilindradas(valor){
            this.#cilindradas=valor;
        }
        mover(){
            return 'A moto está acelerando';
        }
    }
    const veiculos =[];

    function atualizarInterface(){
        const tipo = document.getElementById('tipoInput').value;
        const label= document.getElementById('labelDinamico');
        label.innerText = tipo === 'carro' ? "Quantidade de Portas:" : "Cilindradas:";
    }


function cadastrar() {
    const marca = document.getElementById('marcaInput').value;
    const modelo = document.getElementById('modeloInput').value;
    const tipo = document.getElementById('tipoInput').value;
    const valorExtra = document.getElementById('valorExtraInput').value;

    let novo;
    if (tipo === 'carro') {
        novo = new Carro();
        novo.portas = valorExtra;
    } else {
        novo = new Moto();
        novo.cilindradas = valorExtra;
    }


    novo.marca = marca;
    novo.modelo = modelo;

    veiculos.push(novo);
    
    document.getElementById('output').innerText = "Veículo cadastrado com sucesso!";
    limparCampos();
}

function listarSistema() {
    const div = document.getElementById('output');
    if (veiculos.length === 0) {
        div.innerText = "Nenhum veículo cadastrado.";
        return;
    }

    let lista = "VEÍCULOS CADASTRADOS:\n";
    veiculos.forEach((v, index) => {
        let infoExtra = v instanceof Carro ? ` | Portas: ${v.portas}` : ` | Cilindradas: ${v.cilindradas}`;
        lista += `${index + 1}. ${v.exibirInfo()}${infoExtra}`;
    });
    div.innerText = lista;
}

function moverTodosSistema() {
    const div = document.getElementById('output');
    if (veiculos.length === 0) {
        div.innerText = "Não há veículos para mover.";
        return;
    }

    let acoes = "STATUS DE MOVIMENTO:\n";
    veiculos.forEach(v => {
        acoes += `${v.marca}: ${v.mover()}`;
    });
    div.innerText = acoes;
}

function limparCampos() {
    document.getElementById('marcaInput').value = "";
    document.getElementById('modeloInput').value = "";
    document.getElementById('valorExtraInput').value = "";
}
