
const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".pricing-card");
        const planName = card.querySelector("h2").textContent;
        const planPrice = card.querySelector(".price").textContent;

        alert(
            `You selected the ${planName} plan!\nPrice: ${planPrice}`
        );

    });

});
