import axios from "axios";
const cartes = document.getElementById('inventory-grid')
const inputVille = document.getElementById('weather-custom-city')


let plants = []



function creerCarte( image , name , categ , expo , scienName , price , quant ){
    const article = document.createElement('article')
    article.className = "group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-[#97C33A] hover:shadow-md"
     const divImg = document.createElement('div')
     divImg.className = "relative aspect-[16/10] w-full overflow-hidden bg-slate-100"
     const img = document.createElement('img')
     img.className = "h-full w-full object-cover transition duration-300 group-hover:scale-105"
     img.src = image
     img.alt = name

     
     
     
     const divPere = document.createElement('div')
     divPere.className = "flex flex-1 flex-col gap-3 p-4"
     const divFils1 = document.createElement('div')
     divFils1.className = "flex flex-wrap gap-1.5"
     const category = document.createElement('span')
     category.className = "rounded-full bg-[#97C33A]/25 px-2.5 py-0.5 text-xs font-semibold text-[#1E3A0A]"
     category.textContent = categ

     const exposition = document.createElement('span')
     exposition.className = "rounded-full bg-[#56BCEB]/25 px-2.5 py-0.5 text-xs font-semibold text-sky-950"
     exposition.textContent = expo
     divFils1.append(category , exposition)
     const divFils2 = document.createElement('div')
     const nom = document.createElement('h3')
     nom.className = "text-base font-bold text-slate-900"
     nom.textContent = name
     const scientificName = document.createElement('p')
     scientificName.className = "mt-0.5 text-sm italic text-slate-500"
     scientificName.textContent = scienName

     divFils2.append(nom , scientificName)

     const divFils3 = document.createElement('div')
     divFils3.className = "mt-auto flex items-center justify-between border-t border-slate-100 pt-3 tabular-nums"
     const prix = document.createElement('span')
     prix.className = "text-base font-bold text-slate-900"
     prix.textContent = `${price} DH `
     const quantity = document.createElement('span')
     quantity.className = "text-sm font-medium text-slate-600"
     quantity.textContent = `Stock : ${quant}`
     
 if(quant <= 5 ){
const critique = document.createElement('span')
     critique.className = "absolute top-3 right-3 rounded-full border border-amber-900/15 bg-[#FCE74C] px-3 py-1 text-xs font-bold text-[#422006] shadow-xs"
     critique.textContent = "Stock critique"
     quantity.className = "rounded-md bg-[#FCE74C]/40 px-2 py-0.5 text-xs font-bold text-[#422006]"
     divImg.append(img , critique)
     }else{
         divImg.append(img)
     }

     divFils3.append(prix , quantity)

     const divFils4 = document.createElement('div')
     divFils4.className = "flex gap-2 pt-1"
     const modifier = document.createElement('button')
     modifier.className = "flex-1 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#56BCEB] hover:bg-[#56BCEB]/20"
     modifier.type = "button"
     modifier.id = "btn-md"
     modifier.textContent = "Modifier"
     const supp = document.createElement('button')
     supp.className = "flex-1 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-amber-400 hover:bg-[#FCE74C]/40"
   supp.textContent = "Supprimer"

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

  let  image = e.image 
  let name =  e.name
  let categ = e.category
  let expo = e.exposition
  let scienName =e.scientificName
  let price = e.price
  let quant = e.quantity

    creerCarte( image , name , categ , expo , scienName , price , quant )
});

document.getElementById('btn-tous').addEventListener("click" , () => {
cartes.textContent = ""
plants = data.plants
plants.forEach(e => {

  let  image = e.image 
  let name =  e.name
  let categ = e.category
  let expo = e.exposition
  let scienName =e.scientificName
  let price = e.price
  let quant = e.quantity

    creerCarte( image , name , categ , expo , scienName , price , quant )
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

const nbrReference = plants.filter((e , index , tab) =>{
    return tab.findIndex( p => p.category === e.category)=== index
}).length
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

afficherTotal()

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





afficherCarte()



document.getElementById('btn-open-add').addEventListener("click" , () => {

document.getElementById('plant-modal').classList.remove('hidden')


})





//  function ajouterCarte() {

//     const image = document.getElementById('plant-image').value;
//     const name = document.getElementById('plant-name').value;
//     const categ = document.getElementById('plant-category').value;
//     const expo = document.getElementById('plant-exposition').value;
//     const scienName = document.getElementById('plant-scientific-name').value;
//     const price = Number(document.getElementById('plant-price').value);
//     const quant = Number(document.getElementById('plant-quantity').value);

//     const nouvellePlante = {
//         image: image,
//         name: name,
//         category: categ,
//         exposition: expo,
//         scientificName: scienName,
//         price: price,
//         quantity: quant
//     };

//     plants.push(nouvellePlante);

//     creerCarte(image, name, categ, expo, scienName, price, quant);

//     document.getElementById('plant-modal').classList.add('hidden');
// }