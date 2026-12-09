import axios from "axios";
const cartes = document.getElementById("inventory-grid");
const inputVille = document.getElementById("weather-custom-city");
const btnVille = document.querySelectorAll(".city-btn");
const btnCategory = document.querySelectorAll(".category-tab")
const regexNom = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/
const regexScientifique = /^[A-Za-zÀ-ÿ\s.]{2,80}$/
const regexQuantite = /^\d+$/
const regexPrix = /^\d+(\.\d{1,2})?$/
const regexImage = /^https?:\/\/.+/
let idModifier = null;
let plants = [];


function validerFormulaire() {

    const nom = document.getElementById('input-nom').value.trim()
    const scientifique = document.getElementById('input-scientifique').value.trim()
    const quantite = document.getElementById('input-quantite').value.trim()
    const prix = document.getElementById('input-prix').value.trim()
    const image = document.getElementById('input-image').value.trim()

    let formulaireValide = true

    if (!regexNom.test(nom)) {
        document.getElementById('err-nom').textContent = "Le nom doit contenir entre 2 et 50 caractères."
        document.getElementById('err-nom').classList.remove('hidden')
        formulaireValide = false
    } else {
        document.getElementById('err-nom').classList.add('hidden')
    }

    if (scientifique !== "" && !regexScientifique.test(scientifique)) {
        document.getElementById('err-scientifique').textContent = "Nom scientifique invalide."
        document.getElementById('err-scientifique').classList.remove('hidden')
        formulaireValide = false
    } else {
        document.getElementById('err-scientifique').classList.add('hidden')
    }

    if (!regexQuantite.test(quantite)) {
        document.getElementById('err-quantite').textContent = "La quantité doit être un nombre entier positif."
        document.getElementById('err-quantite').classList.remove('hidden')
        formulaireValide = false
    } else {
        document.getElementById('err-quantite').classList.add('hidden')
    }

    if (!regexPrix.test(prix)) {
        document.getElementById('err-prix').textContent = "Le prix doit être un nombre positif."
        document.getElementById('err-prix').classList.remove('hidden')
        formulaireValide = false
    } else {
        document.getElementById('err-prix').classList.add('hidden')
    }

    if (image !== "" && !regexImage.test(image)) {
        document.getElementById('err-image').textContent = "URL de l'image invalide."
        document.getElementById('err-image').classList.remove('hidden')
        formulaireValide = false
    } else {
        document.getElementById('err-image').classList.add('hidden')
    }
    

    return formulaireValide
}


 function rechercherPlant() {

  
     const recherche = document.getElementById('search-input').value.trim().toLowerCase()

    const resultat = plants.filter(e => {
        return e.name.toLowerCase().includes(recherche)
    })

    cartes.textContent = ""
  if (resultat.length === 0) {
        document.getElementById("empty-state").classList.remove("hidden")
         document.getElementById("btn-tous").classList.add('hidden')

    } else {
        document.getElementById("empty-state").classList.add("hidden")
    }
    resultat.forEach(e => {
        creerCarte(
            e.id,
            e.image,
            e.name,
            e.category,
            e.exposition,
            e.scientificName,
            e.price,
            e.quantity
        )
    })
          document.getElementById('visible-count').textContent = `${resultat.length} résultat`
   
   

}


btnCategory.forEach(btn => {
  btn.addEventListener('click' ,() =>{
    let result = plants
 if(btn.dataset.category === "Toutes" ){
  cartes.textContent = ""
result.forEach(e => {
   creerCarte(
            e.id,
            e.image,
            e.name,
            e.category,
            e.exposition,
            e.scientificName,
            e.price,
            e.quantity
        )
        resetBoutonsCtegory()

        btn.className = "category-tab px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer bg-[var(--color-background)] text-[var(--color-text)] border border-[var(--color-accent)]"

})
 }else{
   result = plants.filter(e => {
  return e.category === btn.dataset.category 
})
resetBoutonsCtegory()
btn.className = "category-tab px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer bg-[var(--color-background)] text-[var(--color-text)] border border-[var(--color-accent)]"

cartes.textContent = ""
result.forEach(e => {
   creerCarte(
            e.id,
            e.image,
            e.name,
            e.category,
            e.exposition,
            e.scientificName,
            e.price,
            e.quantity
        )
})
 }

      document.getElementById('visible-count').textContent = `${result.length} résultat`
document.getElementById("btn-voir-tous").classList.add("hidden");
  })

})



function afficheCritique(){
  const result = plants.filter(e =>{
    return e.quantity <= 5
  })
cartes.textContent = ""

 if (result.length === 0) {
        document.getElementById("empty-state").classList.remove("hidden")
         document.getElementById("btn-tous").classList.add('hidden')

    } else {
        document.getElementById("empty-state").classList.add("hidden")
    }
   result.forEach(e => {
        creerCarte(
            e.id,
            e.image,
            e.name,
            e.category,
            e.exposition,
            e.scientificName,
            e.price,
            e.quantity
        )
    })
      document.getElementById('visible-count').textContent = `${result.length} résultat`


}




function meteoLoading(){
    document.getElementById('weather-loader').classList.remove('hidden')
    document.getElementById('weather-data').classList.add('hidden')
}
function carteLoading(){
    document.getElementById('plants-loader').classList.remove('hidden')
    document.getElementById('liste-plante').classList.add('hidden')


}

function creerCarte(id, image, name, categ, expo, scienName, price, quant) {
  const article = document.createElement("article");
  article.className =
    "carte-plant group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md";
  article.dataset.id = id;
  const divImg = document.createElement("div");
  divImg.className =
    "div-image relative aspect-[16/10] w-full overflow-hidden bg-slate-100";

  const img = document.createElement("img");
  img.className =
    "h-full w-full object-cover transition duration-300 ";
  img.src = image;
  img.alt = name;
  img.id = `image-${id}`;

  const divPere = document.createElement("div");
  divPere.className = "flex flex-1 flex-col gap-3 p-4";
  const divFils1 = document.createElement("div");
  divFils1.className = "flex flex-wrap gap-1.5";
  const category = document.createElement("span");
  category.className =
    "rounded-full bg-[--color-primary]/25 px-2.5 py-0.5 text-xs font-semibold text-[var(--color-text)]";
  category.textContent = categ;
  category.id = `category-${id}`;
  const exposition = document.createElement("span");
  exposition.className =
    "rounded-full bg-[var(--color-accent)]/25 px-2.5 py-0.5 text-xs font-semibold ";
  exposition.textContent = expo;
  exposition.id = `exposition-${id}`;

  divFils1.append(category, exposition);
  const divFils2 = document.createElement("div");
  const nom = document.createElement("h3");
  nom.className = "text-base font-bold text-slate-900";
  nom.textContent = name;
  nom.id = `nom-${id}`;
  const scientificName = document.createElement("p");
  scientificName.className = "mt-0.5 text-sm italic text-slate-500";
  scientificName.textContent = scienName;
  scientificName.id = `scientific-${id}`;

  divFils2.append(nom, scientificName);

  const divFils3 = document.createElement("div");
  divFils3.className =
    "mt-auto flex items-center justify-between border-t border-slate-100 pt-3 ";
  const prix = document.createElement("span");
  prix.className = "prix-carte text-base font-bold text-slate-900";
  prix.textContent = `${price} `;
  prix.id = `prix-${id}`;

  const quantity = document.createElement("span");
  quantity.className = " quantity text-sm font-medium text-slate-600";
  quantity.textContent = `Stock : ${quant}`;
  quantity.id = `quantity-${id}`;

  if (quant <= 5) {
    const critique = document.createElement("span");
    critique.className =
      "critique absolute top-3 right-3 rounded-full border border-amber-900/15 bg-[#FCE74C] px-3 py-1 text-xs font-bold text-[#422006] shadow-xs";
    critique.textContent = "Stock critique";
    quantity.className =
      "quantity rounded-md bg-[#FCE74C]/40 px-2 py-0.5 text-xs font-bold text-[#422006]";
    divImg.append(img, critique);
  } else {
    divImg.append(img);
  }

  divFils3.append(prix, quantity);

  const divFils4 = document.createElement("div");
  divFils4.className = "flex gap-2 pt-1";
  const modifier = document.createElement("button");
  modifier.className =
    "btn-modifier flex-1 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#56BCEB] hover:bg-[#56BCEB]/20";
  modifier.type = "button";
  modifier.dataset.id = id;
  modifier.textContent = "Modifier";
  const supp = document.createElement("button");
  supp.className =
    "btn-supp flex-1 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-[#FCE74C]/40";
  supp.textContent = "Supprimer";
  supp.dataset.id = id;
  supp.type = "button";
  divFils4.append(modifier, supp);
  divPere.append(divFils1, divFils2, divFils3, divFils4);

  article.append(divImg, divPere);
  cartes.append(article);
}

async function afficherCarte() {
  carteLoading()
  try {
    const reponse = await fetch("/data/plants.json");
    await new Promise(resolve => setTimeout(resolve, 1000));

    document.getElementById("empty-state").classList.add("hidden");
    const data = await reponse.json();
    let plantes = data.plants.slice(0, 15);
    plants = data.plants;
calculerTotal();
    plantes.forEach((e) => {
      let id = e.id;
      let image = e.image;
      let name = e.name;
      let categ = e.category;
      let expo = e.exposition;
      let scienName = e.scientificName;
      let price = e.price;
      let quant = e.quantity;

      creerCarte(id, image, name, categ, expo, scienName, price, quant);
        document.getElementById('visible-count').textContent = `${plantes.length} résultat`
    });

    document.getElementById("btn-tous").addEventListener("click", () => {
      cartes.textContent = "";
      plants = data.plants;
      calculerTotal()
      plants.forEach((e) => {
        let id = e.id;
        let image = e.image;
        let name = e.name;
        let categ = e.category;
        let expo = e.exposition;
        let scienName = e.scientificName;
        let price = e.price;
        let quant = e.quantity;

        creerCarte(id, image, name, categ, expo, scienName, price, quant);
            document.getElementById('visible-count').textContent = `${plants.length} résultat`

      });
      document.getElementById("btn-voir-tous").classList.add("hidden");
    });
  } catch (error) {
    document.getElementById("empty-state").classList.remove("hidden");
    document.getElementById("btn-voir-tous").classList.add("hidden");
  }finally{
     document.getElementById('plants-loader').classList.add('hidden')
     document.getElementById('liste-plante').classList.remove('hidden')
  }
}

async function affichageMeteo(ville) {
  document.getElementById("weather-error").classList.add("hidden");

  meteoLoading() 
  try {
     const geoCode = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&countryCode=MA`;
await new Promise(resolve => setTimeout(resolve, 1000));
    const dataGeo = await axios.get(geoCode);
    const [langLat] = dataGeo.data.results;
    const urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${langLat.latitude}&longitude=${langLat.longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
    const dataMeteo = await axios.get(urlMeteo);
    const infoMeteo = dataMeteo.data.current;
    const reponse = await fetch("/data/icones.json");

    const WEATHER_CODES = await reponse.json();

    document.getElementById("weather-location-label").textContent =
      langLat.name;
    document.getElementById("weather-temp").textContent =
      `${infoMeteo.temperature_2m}°C`;
    document.getElementById("weather-wind").textContent =
      `${infoMeteo.wind_speed_10m}km/h`;

    document.getElementById("weather-icone").textContent =
      WEATHER_CODES[infoMeteo.weather_code].icon;
    document.getElementById("weather-advice-text").textContent =
      WEATHER_CODES[infoMeteo.weather_code].conseilArrosage;
    document.getElementById("weather-data").classList.remove("hidden");


    } catch (error) {
        document.getElementById("weather-error").classList.remove("hidden");
        document.getElementById("weather-data").classList.add("hidden");

        console.log(error);

    } finally {
        document.getElementById("weather-loader").classList.add("hidden");
    }
}
function calculerTotal() {

    const totalQuantite = plants.reduce((acc, e) => {
        return acc + Number(e.quantity)
    }, 0)

    document.getElementById('kpi-total-qty').textContent = totalQuantite


    const totalValeur = plants.reduce((acc, e) => {
        return acc + (Number(e.quantity) * Number(e.price))
    }, 0)
const critique = plants.filter(e => e.quantity <= 5)
    document.getElementById('kpi-total-value').textContent = `${totalValeur} DH`

document.getElementById('kpi-critical-text').textContent = `${critique.length} Stock Critique`
    document.getElementById('kpi-references').textContent = plants.length
     document.getElementById('visible-count').textContent = `${plants.length} résultat`
}


function ajouterPlant() {
  if(!validerFormulaire()) return

  const nom = document.getElementById("input-nom").value.trim();
  const scientifique = document
    .getElementById("input-scientifique")
    .value.trim();
  const categorie = document.getElementById("input-categorie").value.trim();
  const exposition = document.getElementById("input-exposition").value.trim();
  const quantite = document.getElementById("input-quantite").value.trim();
  const prix = document.getElementById("input-prix").value.trim();
  const image = document.getElementById("input-image").value.trim();

  const nouvellePlante = {
    id: Date.now(),
    name: nom,
    scientificName: scientifique,
    category: categorie,
    exposition: exposition,
    quantity: quantite,
    price: prix,
    image: image,
  };
  plants.push(nouvellePlante);
  creerCarte(
    nouvellePlante.id,
    nouvellePlante.image,
    nouvellePlante.name,
    nouvellePlante.category,
    nouvellePlante.exposition,
    nouvellePlante.scientificName,
    nouvellePlante.price,
    nouvellePlante.quantity,
  );
calculerTotal()
  document.getElementById("plant-modal").classList.add("hidden");
  document.getElementById("plant-form").reset();
}

affichageMeteo("Nador");
document.getElementById("btn-search").addEventListener("click", () => {
  const ville = inputVille.value.trim();

  if (ville != "") {
    document.getElementById("weather-error").classList.add("hidden");
    document.getElementById("weather-data").classList.remove("hidden");
    affichageMeteo(ville);
  } else {
    document.getElementById("weather-error").classList.remove("hidden");
    document.getElementById("weather-data").classList.add("hidden");
  }
});

function modifierCarte(id) {

   
  const plant = plants.find((e) => e.id == id);

  idModifier = id;
  document.getElementById("plant-modal").classList.remove("hidden");

  document.getElementById("input-nom").value = plant.name;
  document.getElementById("input-scientifique").value = plant.scientificName;
  document.getElementById("input-categorie").value = plant.category;
  document.getElementById("input-exposition").value = plant.exposition;
  document.getElementById("input-quantite").value = plant.quantity;
  document.getElementById("input-prix").value = plant.price;
  document.getElementById("input-image").value = plant.image;
}

cartes.addEventListener("click", (e) => {
  const bouton = e.target.closest(".btn-modifier");

  if (bouton) {
    modifierCarte(bouton.dataset.id);
  }
});

function enregitrerModif() {
  if (!validerFormulaire()) return
  const plant = plants.find((e) => e.id == idModifier);

  if (!plant) return;

  plant.name = document.getElementById("input-nom").value.trim();
  plant.scientificName = document.getElementById("input-scientifique").value.trim();
  plant.category = document.getElementById("input-categorie").value.trim();
  plant.exposition = document.getElementById("input-exposition").value.trim();
  plant.quantity = Number(document.getElementById("input-quantite").value);
  plant.price = Number(document.getElementById("input-prix").value);
  plant.image = document.getElementById("input-image").value.trim();

  const carte = cartes.querySelector(`[data-id="${idModifier}"]`);

  carte.querySelector(`#nom-${idModifier}`).textContent = plant.name;
  carte.querySelector(`#scientific-${idModifier}`).textContent =
    plant.scientificName;
  carte.querySelector(`#category-${idModifier}`).textContent = plant.category;
  carte.querySelector(`#exposition-${idModifier}`).textContent =
    plant.exposition;
  carte.querySelector(`#quantity-${idModifier}`).textContent =
    `Stock : ${plant.quantity}`;
  carte.querySelector(`#prix-${idModifier}`).textContent = `${plant.price} DH`;
  carte.querySelector(`#image-${idModifier}`).src = plant.image;

  const divImg = carte.querySelector(".div-image");

  let critique = divImg.querySelector(".critique");

  if (plant.quantity <= 5) {
    if (!critique) {
      critique = document.createElement("span");
      critique.className =
        "critique absolute top-3 right-3 rounded-full border border-amber-900/15 bg-[#FCE74C] px-3 py-1 text-xs font-bold text-[#422006] shadow-xs";
      critique.textContent = "Stock critique";
      carte.querySelector(".quantity").className =
        "quantity rounded-md bg-[#FCE74C]/40 px-2 py-0.5 text-xs font-bold text-[#422006]";
      divImg.append(critique);
    }
  } else {
    if (critique) {
      critique.remove();
      carte.querySelector(".quantity").className =
        " quantity text-sm font-medium text-slate-600";
    }
  }

  document.getElementById("plant-modal").classList.add("hidden");
  document.getElementById("plant-form").reset();

  idModifier = null;
  calculerTotal()
}


afficherCarte();
function resetBoutonsVille() {
  btnVille.forEach((btn) => {
    btn.className =
      "city-btn px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-[#F1F5F9] hover:text-[#0F172A]";
  });
}
function resetBoutonsCtegory() {
  btnCategory.forEach((btn) => {
    btn.className = "category-tab px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] border border-[#E2E8F0]";
  });
}

document.getElementById("btn-open-add").addEventListener("click", () => {
  document.getElementById("plant-modal").classList.remove("hidden");
});
document.getElementById("btn-submit-plant").addEventListener("click", () => {
  if (idModifier !== null) {
    enregitrerModif();
  } else {
    console.log("Je lance l'ajout");
    ajouterPlant();
  }
});

btnVille.forEach((btn) => {
  btn.addEventListener("click", () => {
    const ville = btn.dataset.city;

    affichageMeteo(ville);
    btnVille.forEach((b) => {
      resetBoutonsVille();
    });
    btn.className =
      "city-btn px-2.5 py-1 rounded-md text-xs font-medium border  cursor-pointer bg-skybrand-tint text-skybrand-ink border-[var(--color-secondary)] font-semibold";
  });
});

inputVille.addEventListener("input", resetBoutonsVille);

function supprimerPlante(id) {
const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?")

    if (!confirmation) return

  plants = plants.filter((plant) => plant.id != id);

  cartes.querySelector(`[data-id="${id}"]`).remove();
  calculerTotal()
}

cartes.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-supp")) {
    const id = e.target.dataset.id;
    supprimerPlante(id);
  }
});

document.getElementById("btn-refresh-weather").addEventListener("click", () => {
  affichageMeteo("Nador");
  resetBoutonsVille();
});

document.getElementById("btn-cancel-plant-modal").addEventListener("click" , () => {
document.getElementById('plant-modal').classList.add('hidden')
})
document.getElementById("btn-close-plant-modal").addEventListener("click" , () => {
document.getElementById('plant-modal').classList.add('hidden')
})
document.getElementById('search-input').addEventListener('input', rechercherPlant)
document.getElementById('toggle-critical-filter').addEventListener('click',afficheCritique)

document.getElementById('sort-select').addEventListener('change', trierPlants)

function trierPlants() {

    const choix = document.getElementById('sort-select').value

    let resultat = [...plants]

    switch (choix) {

        case "name-asc":
            resultat.sort((a, b) => a.name.localeCompare(b.name))
            break

        case "name-desc":
            resultat.sort((a, b) => b.name.localeCompare(a.name))
            break

        case "price-asc":
            resultat.sort((a, b) => a.price - b.price)
            break

        case "price-desc":
            resultat.sort((a, b) => b.price - a.price)
            break

        case "qty-asc":
            resultat.sort((a, b) => a.quantity - b.quantity)
            break

        case "qty-desc":
            resultat.sort((a, b) => b.quantity - a.quantity)
            break
    }

    cartes.textContent = ""

    resultat.forEach(e => {
        creerCarte(
            e.id,
            e.image,
            e.name,
            e.category,
            e.exposition,
            e.scientificName,
            e.price,
            e.quantity
        )
    })
}


document.getElementById('input-nom').addEventListener('input', () => {
    const nom = document.getElementById('input-nom').value.trim()

    if (!regexNom.test(nom)) {
        document.getElementById('err-nom').textContent = "Le nom doit contenir entre 2 et 50 caractères."
        document.getElementById('err-nom').classList.remove('hidden')
    } else {
        document.getElementById('err-nom').classList.add('hidden')
    }
})

document.getElementById('input-scientifique').addEventListener('input', () => {
    const scientifique = document.getElementById('input-scientifique').value.trim()

    if (scientifique !== "" && !regexScientifique.test(scientifique)) {
        document.getElementById('err-scientifique').textContent = "Nom scientifique invalide."
        document.getElementById('err-scientifique').classList.remove('hidden')
    } else {
        document.getElementById('err-scientifique').classList.add('hidden')
    }
})

document.getElementById('input-quantite').addEventListener('input', () => {
    const quantite = document.getElementById('input-quantite').value.trim()

    if (!regexQuantite.test(quantite)) {
        document.getElementById('err-quantite').textContent = "La quantité doit être un nombre entier positif."
        document.getElementById('err-quantite').classList.remove('hidden')
    } else {
        document.getElementById('err-quantite').classList.add('hidden')
    }
})

document.getElementById('input-prix').addEventListener('input', () => {
    const prix = document.getElementById('input-prix').value.trim()

    if (!regexPrix.test(prix)) {
        document.getElementById('err-prix').textContent = "Le prix doit être un nombre positif."
        document.getElementById('err-prix').classList.remove('hidden')
    } else {
        document.getElementById('err-prix').classList.add('hidden')
    }
})

document.getElementById('input-image').addEventListener('input', () => {
    const image = document.getElementById('input-image').value.trim()

    if (image !== "" && !regexImage.test(image)) {
        document.getElementById('err-image').textContent = "URL de l'image invalide."
        document.getElementById('err-image').classList.remove('hidden')
    } else {
        document.getElementById('err-image').classList.add('hidden')
    }
})


