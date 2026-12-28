// Inicializa os ícones iniciais da página
lucide.createIcons();

// Configura data mínima como hoje no formulário
const dateInput = document.getElementById('bookingDate');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;
}

// Carrega os barbeiros a partir de /data/barbeiros.json
async function loadBarbers() {
    const carousel = document.getElementById('barbersCarousel');
    const barberSelect = document.getElementById('barberSelect');

    try {
        const response = await fetch('./data/barbeiros.json');
        if (!response.ok) {
            throw new Error(`Erro HTTP ao buscar barbeiros: ${response.status}`);
        }
        const barbeiros = await response.json();

        // Limpa e renderiza os cards no carrossel e opções no select
        carousel.innerHTML = '';

        barbeiros.forEach((barbeiro) => {
            const badgeClasses = barbeiro.badgeStyle === 'gold'
                ? 'bg-gold text-carbon'
                : 'bg-carbon border border-gold text-gold';

            const placeholderText = encodeURIComponent(barbeiro.nome);

            const cardHTML = `
                <div class="min-w-[82%] sm:min-w-[46%] lg:min-w-[31.8%] snap-start bg-carbon border border-cream/15 hover:border-gold rounded-2xl overflow-hidden flex flex-col transition-colors">
                    <div class="aspect-square overflow-hidden bg-carbon relative">
                        <img 
                            src="${barbeiro.foto}" 
                            onerror="this.src='https://placehold.co/800x800/0C0C0E/C69749?text=${placeholderText}'"
                            alt="Barbeiro ${barbeiro.nome}" 
                            class="w-full h-full object-cover"
                        >
                        <span class="absolute top-4 left-4 ${badgeClasses} text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                            ${barbeiro.badge}
                        </span>
                    </div>
                    <div class="p-6 flex-1 flex flex-col justify-between">
                        <div>
                            <h3 class="font-display text-2xl font-bold text-cream uppercase">${barbeiro.nome}</h3>
                            <p class="text-gold text-xs font-semibold uppercase tracking-wider mt-0.5 mb-3">${barbeiro.especialidade}</p>
                            <p class="text-sm text-cream/70 leading-relaxed mb-5">${barbeiro.descricao}</p>
                        </div>
                        <button onclick="openBookingModal('Combo Estilo Livre', '${barbeiro.nome}')" class="w-full bg-cream/10 hover:bg-gold text-cream hover:text-carbon font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                            <i data-lucide="calendar" class="w-4 h-4"></i>
                            <span>Agendar com ${barbeiro.nome.split(' ')[0]}</span>
                        </button>
                    </div>
                </div>
            `;
            carousel.insertAdjacentHTML('beforeend', cardHTML);

            // Adiciona opção no select do modal
            const option = document.createElement('option');
            option.value = barbeiro.nome;
            option.textContent = barbeiro.nome;
            barberSelect.appendChild(option);
        });

        // Re-renderiza os ícones Lucide criados dinamicamente
        lucide.createIcons();
    } catch (error) {
        console.error('Erro ao carregar /data/barbeiros.json:', error);
        carousel.innerHTML = `
            <p class="text-cream/70 text-sm">Não foi possível carregar a lista de barbeiros no momento.</p>
        `;
    }
}

// Abre o modal de agendamento pré-selecionando serviço e barbeiro
function openBookingModal(serviceName, barberName = 'Sem preferência') {
    const modal = document.getElementById('bookingModal');
    const select = document.getElementById('serviceSelect');
    const barberSelect = document.getElementById('barberSelect');
    const form = document.getElementById('bookingForm');
    const success = document.getElementById('bookingSuccess');

    form.classList.remove('hidden');
    success.classList.add('hidden');

    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value.includes(serviceName.split(' - ')[0])) {
            select.selectedIndex = i;
            break;
        }
    }

    for (let i = 0; i < barberSelect.options.length; i++) {
        if (barberSelect.options[i].value === barberName) {
            barberSelect.selectedIndex = i;
            break;
        }
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Navegação horizontal do carrossel de barbeiros
function scrollBarbers(direction) {
    const carousel = document.getElementById('barbersCarousel');
    const scrollAmount = carousel.clientWidth * 0.8;
    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Fecha o modal de agendamento
function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Processa o envio do formulário de agendamento
function handleBookingSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('clientName').value;
    const service = document.getElementById('serviceSelect').value;
    const barber = document.getElementById('barberSelect').value;
    const dateRaw = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;

    const [year, month, day] = dateRaw.split('-');
    const formattedDate = `${day}/${month}/${year}`;

    document.getElementById('bookingForm').classList.add('hidden');
    const successDiv = document.getElementById('bookingSuccess');
    const summaryText = document.getElementById('summaryText');

    const barberInfo = barber !== 'Sem preferência' ? ` com <strong class="text-cream">${barber}</strong>` : '';
    summaryText.innerHTML = `Valeu, <strong class="text-cream">${name}</strong>! Seu horário para <strong class="text-gold">${service}</strong>${barberInfo} no dia <strong class="text-cream">${formattedDate} às ${time}</strong> foi reservado.`;
    
    successDiv.classList.remove('hidden');
}

// Copia o endereço da barbearia para a área de transferência
function copyAddress() {
    const address = "Av. Principal, 1450 - Sala 02, Centro - Barbearia Estilo Livre";
    const textArea = document.createElement("textarea");
    textArea.value = address;
    document.body.appendChild(textArea);
    textArea.select();
    try {
        document.execCommand('copy');
        const btnText = document.getElementById('copyBtnText');
        btnText.innerText = "Endereço Copiado!";
        setTimeout(() => {
            btnText.innerText = "Copiar Endereço";
        }, 2500);
    } catch (err) {
        console.error('Erro ao copiar endereço:', err);
    }
    document.body.removeChild(textArea);
}

// Fecha o modal ao clicar fora dele
document.getElementById('bookingModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeBookingModal();
    }
});

// Inicializa o carregamento dos barbeiros ao abrir a página
document.addEventListener('DOMContentLoaded', loadBarbers);