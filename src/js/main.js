import axios from "axios";
const cartes = document.getElementById('inventory-grid')
const inputVille = document.getElementById('weather-custom-city')

let idModifier = null 



let plants = []



function creerCarte( id ,image , name , categ , expo , scienName , price , quant ){
    const article = document.createElement('article')
    article.className = "group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#97C33A] hover:shadow-md"
     article.dataset.id = id
    const divImg = document.createElement('div')
     divImg.className = "div-image relative aspect-[16/10] w-full overflow-hidden bg-slate-100"
    
     const img = document.createElement('img')
     img.className = "h-full w-full object-cover transition duration-300 group-hover:scale-105"
     img.src = image
     img.alt = name
     img.id = `image-${id}`

     
     
     
     const divPere = document.createElement('div')
     divPere.className = "flex flex-1 flex-col gap-3 p-4"
     const divFils1 = document.createElement('div')
     divFils1.className = "flex flex-wrap gap-1.5"
     const category = document.createElement('span')
     category.className = "rounded-full bg-[#97C33A]/25 px-2.5 py-0.5 text-xs font-semibold text-[#1E3A0A]"
     category.textContent = categ
category.id = `category-${id}`
     const exposition = document.createElement('span')
     exposition.className = "rounded-full bg-[#56BCEB]/25 px-2.5 py-0.5 text-xs font-semibold text-sky-950"
     exposition.textContent = expo
     exposition.id = `exposition-${id}`

     divFils1.append(category , exposition)
     const divFils2 = document.createElement('div')
     const nom = document.createElement('h3')
     nom.className = "text-base font-bold text-slate-900"
     nom.textContent = name
     nom.id = `nom-${id}`
     const scientificName = document.createElement('p')
     scientificName.className = "mt-0.5 text-sm italic text-slate-500"
     scientificName.textContent = scienName
     scientificName.id = `scientific-${id}`

     divFils2.append(nom , scientificName)

     const divFils3 = document.createElement('div')
     divFils3.className = "mt-auto flex items-center justify-between border-t border-slate-100 pt-3 tabular-nums"
     const prix = document.createElement('span')
     prix.className = "text-base font-bold text-slate-900"
     prix.textContent = `${price} DH `
     prix.id = `prix-${id}`

     const quantity = document.createElement('span')
     quantity.className = " quantity text-sm font-medium text-slate-600"
     quantity.textContent = `Stock : ${quant}`
     quantity.id = `quantity-${id}`
     
 if(quant <= 5 ){
const critique = document.createElement('span')
     critique.className = "critique absolute top-3 right-3 rounded-full border border-amber-900/15 bg-[#FCE74C] px-3 py-1 text-xs font-bold text-[#422006] shadow-xs"
     critique.textContent = "Stock critique"
     quantity.className = "quantity rounded-md bg-[#FCE74C]/40 px-2 py-0.5 text-xs font-bold text-[#422006]"
     divImg.append(img , critique)
     }else{
         divImg.append(img)
     }

     divFils3.append(prix , quantity)

     const divFils4 = document.createElement('div')
     divFils4.className = "flex gap-2 pt-1"
     const modifier = document.createElement('button')
     modifier.className = "btn-modifier flex-1 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#56BCEB] hover:bg-[#56BCEB]/20"
     modifier.type = "button"
     modifier.dataset.id = id
     modifier.textContent = "Modifier"
     const supp = document.createElement('button')
     supp.className = "btn-supp flex-1 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-[#FCE74C]/40"
   supp.textContent = "Supprimer"
   supp.dataset.id = id
supp.type = "button"
   divFils4.append(modifier , supp)
   divPere.append(divFils1 , divFils2 , divFils3 , divFils4)

   article.append(divImg , divPere)
    cartes.append(article)

  }


    






async function afficherCarte() {
   
const reponse = await fetch('/data/plants.json')
try{
    document.getElementById('empty-state').classList.add('hidden')
const data = await reponse.json()
plants = data.plants.slice(0,15)
plants.forEach(e => {
let id = e.id
  let  image = e.image 
  let name =  e.name
  let categ = e.category
  let expo = e.exposition
  let scienName =e.scientificName
  let price = e.price
  let quant = e.quantity

    creerCarte(id , image , name , categ , expo , scienName , price , quant )
});

document.getElementById('btn-tous').addEventListener("click" , () => {
cartes.textContent = ""
plants = data.plants
plants.forEach(e => {
  let id = e.id
  let  image = e.image 
  let name =  e.name
  let categ = e.category
  let expo = e.exposition
  let scienName =e.scientificName
  let price = e.price
  let quant = e.quantity

    creerCarte( id ,image , name , categ , expo , scienName , price , quant )
});
document.getElementById('btn-voir-tous').classList.add('hidden')

})




}catch(error){

    document.getElementById('empty-state').classList.remove('hidden')
    document.getElementById('btn-voir-tous').classList.add('hidden')
    
    
}



    
}



async function affichageMeteo(ville) {
    
 const geoCode = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1`
 try{

     
    const dataGeo = await axios.get(geoCode)
    const [langLat] = dataGeo.data.results
   const urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${langLat.latitude}&longitude=${langLat.longitude}&current=temperature_2m,wind_speed_10m,weather_code`
   const dataMeteo = await axios.get(urlMeteo)
   const infoMeteo = dataMeteo.data.current
   const reponse = await fetch('/data/icones.json');

const WEATHER_CODES = await reponse.json();
   


 document.getElementById('weather-location-label').textContent = langLat.name
 document.getElementById('weather-temp').textContent = `${infoMeteo.temperature_2m}°C`
 document.getElementById('weather-wind').textContent = `${infoMeteo.wind_speed_10m}km/h`
 
 document.getElementById('weather-icone').textContent = WEATHER_CODES[infoMeteo.weather_code].icon
 document.getElementById('weather-advice-text').textContent = WEATHER_CODES[infoMeteo.weather_code].conseilArrosage
  

  




 }catch(error){
    document.getElementById("weather-error").classList.remove('hidden')
    document.getElementById('weather-data').classList.add('hidden')

 }


 

    
}

async function afficherTotal(){
   try{
     const reponse = await fetch('/data/plants.json')
    const data = await reponse.json()
   plants = data.plants

const valaurStock = plants.reduce((acc , plant) =>{
    return acc + (plant.quantity * plant.price)
},0)
document.getElementById('kpi-total-value').textContent = `${valaurStock} DH`

const quantiteTotal = plants.reduce((acc , plant) =>{

    return  acc + plant.quantity
},0)
document.getElementById('kpi-total-qty').textContent = quantiteTotal

const nbrReference = plants.length
document.getElementById('kpi-references').textContent = nbrReference

const critique = plants.filter(e => {
    return e.quantity <= 5
}

).length
document.getElementById('kpi-critical-text').textContent = `${critique} stock critique`


   



    
   }catch(error){
        document.getElementById('kpi-total-qty').textContent = 'aucun'
        document.getElementById('kpi-total-qty').textContent = 'aucun'

   }
   
}

function ajouterPlant(){
    const nom = document.getElementById('input-nom').value.trim()
    const scientifique = document.getElementById('input-scientifique').value.trim() 
    const categorie = document.getElementById('input-categorie').value.trim()
    const exposition = document.getElementById('input-exposition').value.trim()
    const quantite = document.getElementById('input-quantite').value.trim()
    const prix = document.getElementById('input-prix').value.trim()
    const image = document.getElementById('input-image').value.trim()

    const nouvellePlante = {
        id: Date.now(),
      name: nom,
      scientificName: scientifique,
      category: categorie,
      exposition: exposition,
      quantity: quantite,
      price: prix,
      image: image
    }
  plants.push(nouvellePlante)
  creerCarte(
      nouvellePlante.id,
    nouvellePlante.image,
    nouvellePlante.name,
    nouvellePlante.category,
    nouvellePlante.exposition,
    nouvellePlante.scientificName,
    nouvellePlante.price,
    nouvellePlante.quantity

  )

document.getElementById('plant-modal').classList.add('hidden')
document.getElementById('plant-form').reset()
}




affichageMeteo("Nador")
document.getElementById('btn-search').addEventListener("click", () =>{
     const ville =  inputVille.value.trim() 
     
    if(ville != ""){
        document.getElementById("weather-error").classList.add('hidden');
         document.getElementById('weather-data').classList.remove('hidden')
        affichageMeteo(ville)
    }else{
    document.getElementById("weather-error").classList.remove('hidden')
    document.getElementById('weather-data').classList.add('hidden')
    }
})

function modifierCarte(id){
const plant = plants.find(e => e.id == id)

idModifier = id
document.getElementById('plant-modal').classList.remove('hidden')


document.getElementById('input-nom').value = plant.name
document.getElementById('input-scientifique').value = plant.scientificName
document.getElementById('input-categorie').value = plant.category
document.getElementById('input-exposition').value = plant.exposition
document.getElementById('input-quantite').value = plant.quantity
document.getElementById('input-prix').value = plant.price
document.getElementById('input-image').value = plant.image




}


    cartes.addEventListener("click" , (e) =>{
           const bouton = e.target.closest('.btn-modifier')

    if (bouton) {
        

        modifierCarte(bouton.dataset.id)

        
    }
    
    })

    function enregitrerModif() {

    const plant = plants.find(e => e.id == idModifier)

    if (!plant) return

    plant.name = document.getElementById('input-nom').value.trim()
    plant.scientificName = document.getElementById('input-scientifique').value.trim()
    plant.category = document.getElementById('input-categorie').value.trim()
    plant.exposition = document.getElementById('input-exposition').value.trim()
    plant.quantity = Number(document.getElementById('input-quantite').value)
    plant.price = Number(document.getElementById('input-prix').value)
    plant.image = document.getElementById('input-image').value.trim()

    const carte = cartes.querySelector(`[data-id="${idModifier}"]`)

    carte.querySelector(`#nom-${idModifier}`).textContent = plant.name
    carte.querySelector(`#scientific-${idModifier}`).textContent = plant.scientificName
    carte.querySelector(`#category-${idModifier}`).textContent = plant.category
    carte.querySelector(`#exposition-${idModifier}`).textContent = plant.exposition
    carte.querySelector(`#quantity-${idModifier}`).textContent = `Stock : ${plant.quantity}`
    carte.querySelector(`#prix-${idModifier}`).textContent = `${plant.price} DH`
    carte.querySelector(`#image-${idModifier}`).src = plant.image

   const divImg = carte.querySelector('.div-image')

let critique = divImg.querySelector('.critique')

if (plant.quantity <= 5) {

    if (!critique) {
        critique = document.createElement('span')
        critique.className = "critique absolute top-3 right-3 rounded-full border border-amber-900/15 bg-[#FCE74C] px-3 py-1 text-xs font-bold text-[#422006] shadow-xs"
        critique.textContent = "Stock critique"
carte.querySelector('.quantity').className = "quantity rounded-md bg-[#FCE74C]/40 px-2 py-0.5 text-xs font-bold text-[#422006]"
        divImg.append(critique)
    }

} else {
    if (critique) {
        critique.remove()
        carte.querySelector('.quantity').className = " quantity text-sm font-medium text-slate-600"

    }
}

    document.getElementById('plant-modal').classList.add('hidden')
    document.getElementById('plant-form').reset()

    idModifier = null
}





afficherTotal()
afficherCarte()



document.getElementById('btn-open-add').addEventListener("click" , () => {

document.getElementById('plant-modal').classList.remove('hidden')


})
document.getElementById('btn-submit-plant').addEventListener("click", () =>{



    if (idModifier !== null) {
        
        enregitrerModif()
    } else {
        console.log("Je lance l'ajout")
        ajouterPlant()
    }
})






function supprimerPlante(id) {
    plants = plants.filter(plant => plant.id != id)

    cartes.querySelector(`[data-id="${id}"]`).remove()
}

cartes.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-supp')) {
        const id = e.target.dataset.id
        supprimerPlante(id)
    }
})
