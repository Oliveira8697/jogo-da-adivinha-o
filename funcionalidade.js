

// Gerar número aleatório entre 1 e 100
        let numeroSecreto = Math.floor(Math.random() * 100) + 1;

        // Número máximo de tentativas
        let maxTentativas = 10;

        // Contador de tentativas
        let tentativasRestantes = maxTentativas;

        // Mostrar tentativas iniciais
        document.getElementById("tentativas").textContent =
            "Tentativas restantes: " + tentativasRestantes;

        function chutar() {
            let input = document.getElementById("palpite");
            let palpite = Number(input.value);
            let mensagem = document.getElementById("mensagem");

            // Validação
            if (isNaN(palpite) || palpite < 1 || palpite > 100) {
                mensagem.textContent = "Digite um número válido entre 1 e 100!";
                return;
            }

            // Comparação
            if (palpite === numeroSecreto) {
                mensagem.textContent = "🎉 Você acertou!";
                desativarJogo();
                return;
            }

            tentativasRestantes--;

            if (tentativasRestantes === 0) {
                mensagem.textContent =
                    "❌ Você perdeu! O número secreto era " + numeroSecreto;
                desativarJogo();
                return;
            }

            if (palpite < numeroSecreto) {
                mensagem.textContent = "O número secreto é MAIOR.";
            } else {
                mensagem.textContent = "O número secreto é MENOR.";
            }

            document.getElementById("tentativas").textContent =
                "Tentativas restantes: " + tentativasRestantes;

            input.value = "";
        }

        function desativarJogo() {
            document.getElementById("palpite").disabled = true;
        }
    
