function exibir(){
    const desc = document.getElementById('descricao').value;
    const valor = parseFloat(document.getElementById('valor').value);
    const lista = document.getElementById('exibir-lista');

    if(desc== '' || valor <= 0 || isNaN(valor)){
        alert('Preencha todos os campos corretamente')
        return;
    }
    const li = document.createElement('li');
    li.textContent= `${desc} - R$${valor.toFixed(2)}`;

    lista.appendChild(li);

    const btn = document.createElement('button')
    btn.textContent = 'Remover';
    btn.classList.add('remover');
    li.appendChild(btn);

    btn.onclick = function(){
        lista.removeChild(li);
    }
    
    document.getElementById('descricao').value = '';
    document.getElementById('valor').value = '';
}