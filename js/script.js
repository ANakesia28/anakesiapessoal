
const WHATSAPP = "5527988994135";
const PIX_KEY = "15421078736";

const EVENT_DATE = new Date(2027, 3, 16, 0, 0, 0);

// LISTA DE PRESENTES
const gifts = [
    {
        name: "♡ Cozinha",
        items: [
            "Jogo de panelas",
            "Frigideira antiaderente",
            "Panela de pressão",
            "Jogo de pratos",
            "Jogo de pratos fundos",
            "Jogo de copos",
            "Jogo de talheres",
            "Conjunto de xícaras",
            "Conjunto de canecas",
            "Travessas de vidro",
            "Assadeira",
            "Potes com tampa",
            "Tábua de corte",
            "Conjunto de facas",
            "Jarra de água",
            "Garrafa térmica de café ou chá",
            "Forma de bolo",
            "Pano de prato"
        ]
    },
    {
        name: "♡ Eletrodomésticos",
        items: [
            "Micro-ondas",
            "Sanduicheira",
            "Batedeira",
            "Ventilador",
            "Ferro de passar roupa",
            "Panela elétrica",
            "Processador de alimentos",
            "Mixer"
        ]
    },
    {
        name: "♡ Quarto",
        items: [
            "Jogo de cama casal",
            "Segundo jogo de cama casal",
            "Edredom casal",
            "Cobertor casal",
            "Manta para cama",
            "Travesseiros",
            "Protetor de colchão casal",
            "Fronhas",
            "Lençol com elástico"
        ]
    },
    {
        name: "♡ Banheiro",
        items: [
            "Jogo de toalhas de banho",
            "Toalhas de rosto",
            "Tapete de banheiro",
            "Cesto de roupa suja"
        ]
    },
    {
        name: "♡ Organização",
        items: [
            "Kit de potes organizadores",
            "Potes herméticos",
            "Organizador de talheres",
            "Organizador de gavetas",
            "Caixas organizadoras",
            "Cesto organizador",
            "Sapateira",
            "Porta-condimentos",
            "Organizador de geladeira"
        ]
    }
];

// ELEMENTOS DO HTML
const selectedGifts = new Set();

const giftContainer = document.getElementById("gift-list");
const giftCount = document.getElementById("gift-count");
const giftSummary = document.getElementById("gift-summary");
const sendGiftsButton = document.getElementById("send-gifts");

// MOSTRAR A LISTA DE PRESENTES
function renderGifts() {

    if (!giftContainer) return;

    giftContainer.innerHTML = "";

    gifts.forEach(category => {

        const categoryElement = document.createElement("div");
        categoryElement.className = "gift-category";

        const title = document.createElement("h3");
        title.textContent = category.name;

        categoryElement.appendChild(title);

        category.items.forEach(gift => {

            const label = document.createElement("label");
            label.className = "gift-option";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.value = gift;

            const name = document.createElement("span");
            name.textContent = gift;

            const heart = document.createElement("span");
            heart.className = "gift-heart";
            heart.textContent = "♡";

            checkbox.addEventListener("change", () => {

                if (checkbox.checked) {
                    selectedGifts.add(gift);
                } else {
                    selectedGifts.delete(gift);
                }

                updateGiftSummary();
            });

            label.append(checkbox, name, heart);
            categoryElement.appendChild(label);

        });

        giftContainer.appendChild(categoryElement);

    });

    updateGiftSummary();
}

// ATUALIZAR O RESUMO DAS ESCOLHAS
function updateGiftSummary() {

    const giftsArray = Array.from(selectedGifts);

    if (giftCount) {
        giftCount.textContent = giftsArray.length;
    }

    if (giftSummary) {

        if (giftsArray.length > 0) {

            giftSummary.innerHTML = "";

            const list = document.createElement("ul");

            giftsArray.forEach(gift => {

                const item = document.createElement("li");
                item.textContent = "♡ " + gift;

                list.appendChild(item);

            });

            giftSummary.appendChild(list);

        } else {

            giftSummary.textContent =
                "Você ainda não escolheu seus presentes.";

        }
    }

    if (sendGiftsButton) {
        sendGiftsButton.disabled = giftsArray.length === 0;
    }
}

// ENVIAR A ESCOLHA PELO WHATSAPP
if (sendGiftsButton) {

    sendGiftsButton.addEventListener("click", () => {

        const giftsArray = Array.from(selectedGifts);

        if (giftsArray.length === 0) return;

        const message = `Olá, Ana Késia e Maykon! 💙

Escolhi estes presentes para o chá de casa nova do dia 16 de abril de 2027:

${giftsArray.map(gift => "♡ " + gift).join("\n")}

Com carinho!`;

        const url =
            `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");

    });
}

// COPIAR CHAVE PIX
const copyPixButton = document.getElementById("copy-pix");

if (copyPixButton) {

    copyPixButton.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(PIX_KEY);

            copyPixButton.textContent = "Pix copiado! ♡";

            setTimeout(() => {
                copyPixButton.textContent = "Copiar chave Pix";
            }, 2500);

        } catch (error) {

            alert("Copie sua chave Pix: " + PIX_KEY);

        }

    });
}

// CONTAGEM REGRESSIVA
function updateCountdown() {

    const difference = EVENT_DATE.getTime() - Date.now();

    const elements = {
        days: document.getElementById("days"),
        hours: document.getElementById("hours"),
        minutes: document.getElementById("minutes"),
        seconds: document.getElementById("seconds")
    };

    if (difference <= 0) {

        Object.values(elements).forEach(element => {
            if (element) element.textContent = "00";
        });

        return;
    }

    const values = {
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60)
    };

    Object.keys(values).forEach(key => {

        if (elements[key]) {
            elements[key].textContent =
                String(values[key]).padStart(2, "0");
        }

    });
}

// INICIAR FUNÇÕES
renderGifts();
updateCountdown();

setInterval(updateCountdown, 1000);
