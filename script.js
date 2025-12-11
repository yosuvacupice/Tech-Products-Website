// Button text and background color changer
if (document.getElementById("background-change-button")) {
    const btn = document.getElementById("background-change-button");
    btn.addEventListener("click", function () {
        if (btn.innerText === "Register") {
            btn.innerText = "Login";
            btn.style.backgroundColor = "#13B82E";
        }
        else if (btn.innerText === "Login") {
            btn.innerText = "Logout";
            btn.style.backgroundColor = "#8d629b";
        }
        else if (btn.innerText === "Logout") {
            btn.innerText = "Register";
            btn.style.backgroundColor = "#13B82E";
        }
    });
}

// Page load animation
if (!window.location.pathname.endsWith("index.html")) {
    window.addEventListener("load", () => {
        document.body.classList.add("page-slide");
    });
}

// Random background color assignment
if (document.querySelectorAll(".div_background_random")) {
    const colors = [
        "#3b2d2c", "#21a8a2", "#85a7a6", "#f3b7b7","#756980",
        "#ddd8d4", "#1320e2", "#f7f4fb", "#21a8a2","#d84dcb","#383838"
    ];
    const boxes = document.querySelectorAll(".div_background_random");
    boxes.forEach(box => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        box.style.backgroundColor = randomColor;
    });
}

// OPEN BRAND CONTAINER
if (document.getElementById("brands-container")) {
    const open_vivo_container = document.getElementById('open-vivo-container');
    const open_oppo_container = document.getElementById('open-oppo-container');
    const open_realme_container = document.getElementById('open-realme-container');
    const open_refrigerator_container = document.querySelectorAll('.open-refrigerator-container');
    const open_brands_container = document.getElementById('open-brands-container');

    const vivo_container = document.getElementById('vivo-container');
    const oppo_container = document.getElementById('oppo-container');
    const realme_container = document.getElementById('realme-container');
    const refrigerator_container = document.getElementById('refrigerator-container');
    const brands_container = document.getElementById('brands-container');
    open_vivo_container.addEventListener('click', () => {
        vivo_container.style.display = 'block';
        brands_container.style.display = 'none';
    });
    open_oppo_container.addEventListener('click', () => {
        oppo_container.style.display = 'block';
        brands_container.style.display = 'none';
    });
    open_realme_container.addEventListener('click', () => {
        realme_container.style.display = 'block';
        brands_container.style.display = 'none';
    });
    open_refrigerator_container.forEach(btn => {
        btn.addEventListener('click', () => {
            refrigerator_container.style.display = 'block';
            brands_container.style.display = 'none';
        });
    });
    open_brands_container.addEventListener('click', () => {
        brands_container.style.display = 'block';
        vivo_container.style.display = 'none';
        oppo_container.style.display = 'none';
        realme_container.style.display = 'none';
        refrigerator_container.style.display = 'none';
    });
}
