const formulario = document.getElementById('meuFormulario');
        const mensagem = document.getElementById('mensagem');

        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); // Evita o envio do formulário para o servidor

            const valorA = parseFloat(document.getElementById('campoA').value);
            const valorB = parseFloat(document.getElementById('campoB').value);

            if (valorB > valorA) {
                mensagem.textContent = "✅ O formulário é válido! B é maior que A.";
                mensagem.className = "mensagem positivo";
            } else {
                mensagem.textContent = "❌ Formulário inválido! B deve ser maior que A.";
                mensagem.className = "mensagem negativo";
            }
        });