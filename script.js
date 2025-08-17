function adicionarTarefa() {
    const input = document.getElementById('nova-tarefa');
    const valor = input.value.trim();

    if (valor === '') {
        alert('Por favor, digite uma tarefa!');
        return;
    }

    const lista = document.getElementById('lista-tarefas');
    const item = document.createElement('li');

    // Cria o texto da tarefa
    const span = document.createElement('span');
    span.textContent = valor;
    span.onclick = function() {
        item.classList.toggle('concluida');
    };

    // Cria o botão de exclusão
    const deleteBtn = document.createElement('span');
    deleteBtn.textContent = 'x';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = function() {
        lista.removeChild(item);
    };

    item.appendChild(span);
    item.appendChild(deleteBtn);
    lista.appendChild(item);

    input.value = ''; // Limpa o campo de input
}