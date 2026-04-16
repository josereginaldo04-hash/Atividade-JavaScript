// Ajustado para os IDs reais do seu HTML
const formElement = document.querySelector("#form-inscricao");
const btnEnviar = document.querySelector("#btn-enviar");
const messageBox = document.querySelector("#mensagemRetorno");

const selectedSessions = [];

function initPage() {
    bindScheduleButtons();
    bindFormSubmit();
    loadCounter();
}

function bindScheduleButtons() {
    const sessionButtons = document.querySelectorAll("[data-track='agenda']");
    sessionButtons.forEach((button) => {
        // Correção: "addEventListener" (escrita correta)
        button.addEventListener("click", () => {
            const sessionId = button.dataset.sessionId;

            if (selectedSessions.includes(sessionId)) {
                return;
            }

            selectedSessions.push(sessionId);
            button.innerText = "Sessão salva";
            button.classList.remove("btn-outline-dark");
            button.classList.add("btn-dark");

            // Correção: Nome da chave padronizado para "saved-sessions"
            localStorage.setItem("saved-sessions", JSON.stringify(selectedSessions));
        });
    });
}

function loadCounter() {
    // Correção: Nome da chave deve ser o mesmo usado no setItem ("saved-sessions")
    const raw = localStorage.getItem("saved-sessions");
    const parsed = JSON.parse(raw || "[]");
    const amount = document.querySelector("#saved-count");

    if (amount) {
        amount.textContent = parsed.length;
    }
}

function bindFormSubmit() {
    // Correção: Verificação se o botão existe antes de adicionar o evento
    if (!btnEnviar) return;

    btnEnviar.addEventListener("click", function (event) {
        // Correção: preventDefault é uma função ()
        event.preventDefault();

        // Correção: IDs ajustados para corresponderem ao seu HTML
        const nomeInput = document.querySelector("#nome");
        const emailInput = document.querySelector("#email");
        const carreiraInput = document.querySelector("#momento-carreira");
        const ingressoInput = document.querySelector("#ingresso-tipo");
        const termsInput = document.querySelector("#terms");

        // Correção: Fechamento de parêntese no if
        if (nomeInput.value.trim().length < 3) {
            showMessage("erro", "Nome precisa ter no mínimo 3 caracteres.");
            return;
        }

        // Correção: Comparação correta (=== -1) e não atribuição (= -1)
        if (emailInput.value.indexOf("@") === -1) {
            showMessage("erro", "Email inválido.");
            return;
        }

        // Correção: Verificação de valores padrão dos selects
        if (carreiraInput.value === "Selecione" || ingressoInput.value === "Escolha o ingresso") {
            showMessage("erro", "Selecione carreira e ingresso.");
            return;
        }

        if (termsInput.checked === false) {
            showMessage("erro", "Aceite os termos para prosseguir.");
            return;
        }

        const payload = {
            nome: nomeInput.value,
            email: emailInput.value,
            carreira: carreiraInput.value,
            ingresso: ingressoInput.value,
            sessoes: selectedSessions,
            // Correção: ISOString é uma função ()
            createdAt: new Date().toISOString()
        };

        // Correção: Objetos precisam ser transformados em String para o LocalStorage
        localStorage.setItem("last-signup", JSON.stringify(payload));

        showMessage("sucesso", `Inscrição de ${payload.nome} enviada com sucesso!`);
        
        // Correção: Resetar o formulário após sucesso
        if (formElement) formElement.reset();
    });
}

function showMessage(type, text) {
    if (!messageBox) return;
    // Remove a classe d-none que estava no HTML para mostrar a mensagem
    messageBox.classList.remove("sucesso", "erro", "d-none");
    messageBox.classList.add(type);
    messageBox.innerHTML = text;
}

initPage();