
const products = [
    // KAHVALTI
    {name:"Standart Tabak",category:"Kahvaltı",price:250,image:"standart.jpg"},
    {name:"Premium Tabak",category:"Kahvaltı",price:300,image:"premium.jpg"},
    {name:"Serpme Kahvaltı",category:"Kahvaltı",price:550,image:"serpme.jpg"},
    {name:"Sade Omlet",category:"Kahvaltı",price:200,image:"omlet.jpg"},
    {name:"Patatesli Omlet",category:"Kahvaltı",price:250,image:"pattesliomlet.jpg"},
    {name:"Sucuklu Yumurta",category:"Kahvaltı",price:250,image:"sucukluyumurta.jpg"},
    {name:"Menemen",category:"Kahvaltı",price:250,image:"menemen.jpg"},

    // TOSTLAR
    {name:"Kaşarlı Tost",category:"Tostlar",price:150,image:"kasarlı.jpg"},
    {name:"Çift Kaşarlı Tost",category:"Tostlar",price:200,image:"ciftkasar.jpg"},
    {name:"Sucuklu Tost",category:"Tostlar",price:200,image:"sucuklu.jpg"},
    {name:"Yengen",category:"Tostlar",price:220,image:"yengen.jpg"},
    {name:"Güneş Spesiyal",category:"Tostlar",price:250,image:"güneşspecial.jpg"},

    // SANDVİÇLER
    {name:"Merkür",category:"Sandviçler",price:140,image:"merkür.jpg"},
    {name:"Dünya",category:"Sandviçler",price:170,image:"dünya.jpg"},
    {name:"Venüs",category:"Sandviçler",price:190,image:"venüs.jpg"},
    {name:"Mars",category:"Sandviçler",price:170,image:"mars.jpg"},
    {name:"Jüpiter",category:"Sandviçler",price:275,image:"jüpiter.jpg"},
    {name:"Uranüs",category:"Sandviçler",price:275,image:"uranus.jpg"},
    {name:"Satürn",category:"Sandviçler",price:250,image:"satürn.jpg"},
    {name:"Güneş",category:"Sandviçler",price:300,image:"gunes.jpg"},

    // DİĞER
    {name:"Katıklı Ekmek (Biberli Ekmek)",category:"Diğer",price:75,unit:"/ adet",image:"biberl.jpg"},
    {name:"İçli Köfte",category:"Diğer",price:90,unit:"/ adet",image:"içli.jpg"},
    {name:"Zeytinyağlı Yaprak Sarma",category:"Diğer",price:250,unit:"/ 300 gr",image:"yapraksarma.jpg"},
    {name:"Patates Kızartması",category:"Diğer",price:120,image:"kızartma.jpg"},

    // MEZELER
    {name:"Havuç Tarator",category:"Mezeler",price:200,image:"havuctarator.jpg"},
    {name:"Muammara",category:"Mezeler",price:200,image:"muammara.jpg"},
    {name:"Humus",category:"Mezeler",price:200,image:"humus.jpg"},
    {name:"Babagannuş",category:"Mezeler",price:200,image:"babagannus.jpg"},
    {name:"Közbiberli Tarator",category:"Mezeler",price:200,image:"köztarator.jpg"},
    {name:"Atom",category:"Mezeler",price:200,image:"atommeze.jpg"},
    {name:"Mütebbel",category:"Mezeler",price:200,image:"mütebbel.jpg"},
    {name:"Haydari",category:"Mezeler",price:200,image:"haydari.jpg"},

    // SALATALAR
    {name:"Kekik Salatası",category:"Salatalar",price:200,image:"kekiksalata.jpg"},
    {name:"Sürk Salatası",category:"Salatalar",price:200,image:"sürksalata.jpg"},
    {name:"Zeytin Salatası",category:"Salatalar",price:200,image:"zeytinsalata.jpg"},
    {name:"Ton Balıklı Salata",category:"Salatalar",price:300,image:"tonbalıklısalata.jpg"},
    {name:"Mevsim Salata",category:"Salatalar",price:150,image:"mevsimsalata.jpg"},
    {name:"Çoban Salata",category:"Salatalar",price:150,image:"çabansalata.jpg"},

    // İÇECEKLER
    {name:"Portakal Suyu",category:"İçecekler",price:130,image:"portakalsuyu.jpg"},
    {name:"Atom",category:"İçecekler",price:170,image:"atomicecek.jpg"},
    {name:"Ayran",category:"İçecekler",price:50,image:"ayran.png"},
    {name:"Çay",category:"İçecekler",price:20,image:"cay.jpg"},
    {name:"Fanta",category:"İçecekler",price:90,image:"fanta.png"},
    {name:"Beypazarı Soda",category:"İçecekler",price:30,image:"beypazarı.jpg"},
    {name:"Fuse Tea",category:"İçecekler",price:90,image:"fusetea.jpg"},
    {name:"Meyve Suyu",category:"İçecekler",price:90,image:"meyvesu.jpg"},
    {name:"Pepsi",category:"İçecekler",price:90,image:"pepsi.jpg"},
    {name:"Su",category:"İçecekler",price:30,image:"su.jpg"}
];

const productsArea = document.getElementById("products");
const categoriesArea = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

let selectedCategory = "Tümü";
let searchText = "";

const categories = [
    "Tümü",
    ...new Set(products.map(product => product.category))
];

// KATEGORİLERİ OLUŞTUR
function showCategories() {
    categoriesArea.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");

        button.textContent = category;
        button.className = "category-button";

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            selectedCategory = category;
            showCategories();
            showProducts();
        });

        categoriesArea.appendChild(button);
    });
}

// FOTOĞRAF YÜKLENEMEZSE GÜNEŞ SİMGESİ GÖSTER
function imageError(image) {
    const placeholder = document.createElement("div");
    placeholder.className = "product-image-placeholder";
    placeholder.textContent = "☀";
    image.replaceWith(placeholder);
}

// ÜRÜNLERİ GÖSTER
function showProducts() {
    const filteredProducts = products.filter(product => {
        const categoryMatch =
            selectedCategory === "Tümü" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLocaleLowerCase("tr").includes(
                searchText.toLocaleLowerCase("tr")
            );

        return categoryMatch && searchMatch;
    });

    productsArea.innerHTML = "";

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product";

        if (product.image) {
            const image = document.createElement("img");
            image.src = "images/" + product.image;
            image.alt = product.name;
            image.loading = "lazy";
            image.onerror = function () {
                imageError(this);
            };
            card.appendChild(image);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "product-image-placeholder";
            placeholder.textContent = "☀";
            card.appendChild(placeholder);
        }

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("small");
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("div");
        price.className = "product-price";
        price.textContent =
            product.price + " ₺ " + (product.unit || "");

        info.append(category, name, price);
        card.appendChild(info);
        productsArea.appendChild(card);
    });

    emptyMessage.hidden = filteredProducts.length > 0;
}

// ARAMA
searchInput.addEventListener("input", event => {
    searchText = event.target.value.trim();
    showProducts();
});

// TEMA DEĞİŞTİRME
const themeButton = document.getElementById("themeButton");
const themeMenu = document.getElementById("themeMenu");

const savedTheme = localStorage.getItem("gunesTheme");

if (["olive", "cream", "night", "berry"].includes(savedTheme)) {
    document.body.dataset.theme = savedTheme;
}

themeButton.addEventListener("click", () => {
    themeMenu.classList.toggle("open");
});

themeMenu.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        const theme = button.dataset.theme;

        document.body.dataset.theme = theme;
        localStorage.setItem("gunesTheme", theme);

        themeMenu.classList.remove("open");
    });
});

// MOBİL MENÜ
const mobileButton = document.getElementById("mobileButton");
const nav = document.getElementById("nav");

mobileButton.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

// TEMA MENÜSÜ DIŞINA TIKLAYINCA KAPAT
document.addEventListener("click", event => {
    if (!event.target.closest(".theme-area")) {
        themeMenu.classList.remove("open");
    }
});

// AŞAĞI KAYDIRMA ANİMASYONLARI
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// SAYFAYI BAŞLAT
showCategories();
showProducts();
