AOS.init({
    once: true // Assim as animações acontecem apenas uma vez
});

// Código antigo comentado
/*
document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.confirmation__form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const nome = form.querySelector('.confirmation__input').value;
        alert(`Presença confirmada${nome ? ` para ${nome}` : ''}!`);
        form.reset();
    });
});
*/ 

// Código atualizado para exibir um modal de confirmação com confetes

// Função para mostrar o modal
function showConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    modal.classList.add('active');
    launchConfetti();
}

// Função para esconder o modal
function hideConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    modal.classList.remove('active');
    document.querySelector('.confetti-container').innerHTML = '';
}

// Função para lançar confetes
function launchConfetti() {
    const confettiContainer = document.querySelector('.confetti-container'); // Limpa confetes antigos
    confettiContainer.innerHTML = '';
    const colors = ['#ffe066', '#ff69b4', '#400020', '#ffd700', '#ff1493', '#2a5298'];
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)]; // Cores variadas
        confetti.style.animationDelay = (Math.random() * 1.5) + 's'; // Atraso aleatório
        confettiContainer.appendChild(confetti);
    }
}

// Configura os eventos do formulário e do modal
document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.confirmation__form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        showConfirmationModal();
        form.reset();
    });
// Fecha o modal ao clicar no botão
    document.getElementById('closeModal').addEventListener('click', hideConfirmationModal);
});