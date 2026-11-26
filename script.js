
let senhaCofre = [4, 8, 3];
let cofreAberto = false;

function executarAcao(acao) {

    let tela = document.getElementById("mensagem");

    switch (acao) {

        case 'jogar':

            let palpite = [];

            for (let i = 0; i < senhaCofre.length; i++) {
                let valor = document.getElementById("num" + i).value;
                palpite[i] = parseInt(valor, 10);
            }

            if (palpite.some(isNaN)) {
                tela.innerHTML = "Digite os 3 números!";
                break;
            }

            let acertos = 0;

            for (let i = 0; i < senhaCofre.length; i++) {
                if (palpite[i] === senhaCofre[i]) {
                    acertos++;
                }
            }

            if (acertos === senhaCofre.length) {
                cofreAberto = true;
                tela.innerHTML = "🔓 COFRE ABERTO! Parabéns!";
            } else {
                cofreAberto = false;
                tela.innerHTML = "🔒 Senha incorreta! Você acertou " + acertos + " de 3 números.";
            }

            break;

        case 'dica':

            if (senhaCofre[0] % 2 === 0) {
                tela.innerHTML = "💡 Dica: O primeiro número é PAR!";
            } else {
                tela.innerHTML = "💡 Dica: O primeiro número é ÍMPAR!";
            }

            break;

        case 'limpar':

            for (let i = 0; i < senhaCofre.length; i++) {
                document.getElementById("num" + i).value = "";
            }

            cofreAberto = false;
            tela.innerHTML = "Aguardando tentativa...";

            break;

        default:

            tela.innerHTML = "Ação inválida!";

            break;
    }
}
