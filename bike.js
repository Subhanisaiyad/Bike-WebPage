const bikesData = {
    "Royal Enfield": [
        { name: "Continental GT 650", img: "royal/gt-650 wall.webp",price: "₹ 3.49 Lakh", engine: "648cc", mileage: "25 km/l",  speed: "165 km/h", type: "Cafe Racer" },
        { name: "Shotgun 650", img: "royal/shotgun-650-.jpg", price: "₹ 3.94 Lakh",engine: "648cc", mileage: "22 km/l",  speed: "170 km/h", type: "Bobber / Cruiser" },
        { name: "Super Meteor 650", img: "royal/super-metro-650-.jpg", price: "₹ 3.99 Lakh", engine: "648cc", mileage: "25 km/l", speed: "150 km/h", type: "Cruiser" },
        { name: "Interceptor 650", img: "royal/int650-listing.webp", price: "₹ 3.31 Lakh",engine: "648cc", mileage: "25 km/l",  speed: "165 km/h", type: "Classic / Roadster" },
        { name: "Himalayan 450", img: "royal/himalayan-450-.png",price: "₹ 2.85 Lakh",engine: "452cc", mileage: "30 km/l",  speed: "135 km/h", type: "Adventure Tourer" },
        { name: "Scram 411", img: "royal/scram-411.jpg",price: "₹ 2.07 Lakh", engine: "411cc", mileage: "30 km/l",  speed: "130 km/h", type: "Scrambler" },
        { name: "Bullet 350", img: "royal/bullet-350-.jpg",price: "₹ 1.62 Lakh", engine: "349cc", mileage: "37 km/l",  speed: "110 km/h", type: "Classic" },
        { name: "Classic 350", img: "royal/classic-350.jpg",price: "₹ 1.90 Lakh", engine: "349cc", mileage: "35 km/l",  speed: "120 km/h", type: "Modern Classic" },
        { name: "Hunter 350", img: "royal/hunter-350.png", price: "₹ 1.50 Lakh",engine: "349cc", mileage: "36.2 km/l",  speed: "114 km/h", type: "Roadster" }
    ],
    "Jawa": [
        {name:"Jawa 42 Bobber",img:"jawa/42-Bobber-.jpg",price:"₹ 2.10 Lakh",engine:"334cc",mileage:"30 km/l",speed:"129 km/h",type:"Bobber"},
        { name: "Jawa 42", img: "jawa/jawa-42-.jpg", price: "₹ 1.98 Lakh",engine: "294cc", mileage: "32 km/l",  speed: "120 km/h", type: "Classic" },
        { name: "Jawa 350", img: "jawa/jawa-350.jpg", price: "₹ 2.15 Lakh",engine: "334cc", mileage: "30 km/l",  speed: "125 km/h", type: "Retro" },
        { name: "Jawa Perak", img: "jawa/perak.webp", price: "₹ 2.13 Lakh",engine: "334cc", mileage: "30 km/l",  speed: "130 km/h", type: "Bobber" },
        { name: "Yezdi Adventure", img: "jawa/yezdi-Adventure-.jpg", price: "₹ 2.20 Lakh",engine: "334cc", mileage: "28 km/l",  speed: "140 km/h", type: "Adventure Tourer" },
        { name: "Yezdi Roadster", img: "jawa/yezdi-roaster-.jpg", price: "₹ 2.06 Lakh",engine: "334cc", mileage: "30 km/l",  speed: "135 km/h", type: "Roadster" },
        { name: "Yezdi Scrambler", img: "jawa/yezdi-scrambler-.jpg", price: "₹ 2.12 Lakh",engine: "334cc", mileage: "28 km/l",  speed: "130 km/h", type: "Scrambler" }
    ],
    "Triumph": [
        { name: "Bonneville Bobber", img: "trium/bonneville_bobber.avif", price: "₹ 12.05 Lakh",engine: "1200cc", mileage: "22 km/l",  speed: "150 km/h", type: "Bobber"},
        { name: "Bonneville Speedmaster", img: "trium/bonneville_speedmaster.avif", price: "₹ 12.05 Lakh",engine: "1200cc", mileage: "22 km/l",  speed: "161 km/h", type: "Cruiser"},
        { name: "Bonneville T100", img: "trium/bonneville t100.avif", price: "₹ 10.19 Lakh",engine: "900cc", mileage: "25 km/l",  speed: "185 km/h", type: "Modern Classic"},
        { name: "Rocket 3 Storm", img: "trium/rocket_3_storm.avif", price: "₹ 22.49 Lakh",engine: "2458cc", mileage: "15 km/l",  speed: "225 km/h", type: "Muscle Roadster"},
        { name: "Scrambler 900", img: "trium/scrambler 900.avif", price: "₹ 10.24 Lakh",engine: "900cc", mileage: "23 km/l",  speed: "160 km/h", type: "Scrambler"},
        { name: "Scrambler 400 X", img: "trium/scrambler-400.avif", price: "₹ 2.67 Lakh",engine: "398cc", mileage: "28 km/l",  speed: "114 km/h", type: "Scrambler"},
        { name: "Tiger 900", img: "trium/tiger-900.avif", price: "₹ 14.40 Lakh",engine: "888cc", mileage: "25 km/l",  speed: "177 km/h", type: "Adventure"}
    ],
    "Harley": [
        { name: "Breakout", img: "harley/breakout.webp", price: "₹ 34.36 Lakh",engine: "1923cc", mileage: "18 km/l",  speed: "193 km/h", type: "Cruiser"},
        { name: "CVO Street Glide", img: "harley/cvo-street-glide.webp", price: "₹ 55.17 Lakh",engine: "VVT 121", mileage: "16 km/l",  speed: "177 km/h", type: "Touring"},
        { name: "Street Bob", img: "harley/fat-bob.webp", price: "₹ 18.77 Lakh",engine: "1923cc", mileage: "20 km/l",  speed: "156 km/h", type: "Cruiser"},
        { name: "Sportster S", img: "harley/sportster-s.webp", price: "₹ 18.05 Lakh",engine: "1252cc", mileage: "19 km/l",  speed: "220 km/h", type: "Performance Cruiser"},
        { name: "Fat Boy", img: "harley/fat-boy.webp", price: "₹ 25.90 Lakh",engine: "Milwaukee-Eight™ 114", mileage: "18 km/l",  speed: "177 km/h", type: "Cruiser"},
        { name: "Heritage Classic", img: "harley/heritage-classic.webp", price: "₹ 26.59 Lakh",engine: "Milwaukee-Eight™ 114", mileage: "18 km/l",  speed: "190 km/h", type: "Cruiser"},
        { name: "Nightster", img: "harley/nightster.webp", price: "₹ 14.54 Lakh",engine: "Revolution® Max 975T", mileage: "18 km/l",  speed: "175 km/h", type: "Sport"},
    ]
};

let currentBrand = 'Home';
const content = document.getElementById("content");
const controlsContainer = document.getElementById("controlsContainer");
const searchInput = document.getElementById("searchInput");
const sortOptions = document.getElementById("sortOptions");

function renderBikes(bikes) {
    content.innerHTML = "";
    let grid = document.createElement("div");
    grid.className = "grid";

    if (bikes.length === 0) {
        content.innerHTML = `<p style="text-align:center; font-size: 1.2rem;">No bikes found matching your search.</p>`;
        return;
    }

    bikes.forEach(bike => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${bike.img}" alt="${bike.name}" />
            </div>
            <div class="bike-type-badge">${bike.type}</div>
            <div class="info">
                <h3>${bike.name}</h3>
                <p>${bike.price}</p>
                <button class="details-btn" onclick='showDetails(${JSON.stringify(bike)})'>View Details</button>
            </div>
        `;
        grid.appendChild(card);
    });
    content.appendChild(grid);
}

function showPage(brand) {
    currentBrand = brand;
    document.querySelectorAll("#menu li").forEach(li => li.classList.remove("active"));
    if (brand !== 'Home') {
        let target = [...document.querySelectorAll("#menu li")].find(li => li.textContent.includes(brand));
        if (target) target.classList.add("active");
    }

    if (brand === "Home") {
        controlsContainer.style.display = 'none';
        content.innerHTML = `
            <div class="hero">
                <h2>Welcome To LegendaryRides</h2>
                <p>"Two Wheels, Endless Journeys. Discover Your Freedom."</p>
                <button onclick="showPage('Royal Enfield')">Explore Now</button>
            </div>
        `;
    } else {
        controlsContainer.style.display = 'flex';
        searchInput.value = '';
        sortOptions.value = 'default';
        renderBikes(bikesData[brand]);
    }
}

function showDetails(bike) {
    const modal = document.getElementById("bikeModal");
    const modalContent = document.getElementById("modalContent");
    modalContent.innerHTML = `
        <button class="close-btn" onclick="closeModal()">×</button>
        <img src="${bike.img}" alt="${bike.name}" />
        <h2>${bike.name}</h2>
        <p><b>Price:</b> ${bike.price}</p>
        <p><b>Engine:</b> ${bike.engine}</p>
        <p><b>Mileage:</b> ${bike.mileage}</p>
        <p><b>Top Speed:</b> ${bike.speed}</p>
        <p><b>Type:</b> ${bike.type}</p>
    `;
    modal.classList.add("active");
}

function closeModal() {
    document.getElementById("bikeModal").classList.remove("active");
}

function filterAndSortBikes() {
    let filteredBikes = [...bikesData[currentBrand]];
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filteredBikes = filteredBikes.filter(bike => bike.name.toLowerCase().includes(searchTerm));
    }
    
    const sortBy = sortOptions.value;
    const parsePrice = (priceStr) => parseFloat(priceStr.replace('₹', '').replace('Lakh', '').trim());

    if (sortBy === 'low-to-high') {
        filteredBikes.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === 'high-to-low') {
        filteredBikes.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }

    renderBikes(filteredBikes);
}

searchInput.addEventListener('input', filterAndSortBikes);
sortOptions.addEventListener('change', filterAndSortBikes);

// --- UPDATE: Responsive Navbar Logic ---
document.addEventListener("DOMContentLoaded", () => {
    // Show Home page on initial load
    showPage('Home');
    
    const burger = document.getElementById('burger-menu');
    const menu = document.getElementById('menu');
    const menuLinks = document.querySelectorAll('#menu li');

    // Toggle menu on burger click
    burger.addEventListener('click', () => {
        menu.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });

    // Close menu when a link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });
});