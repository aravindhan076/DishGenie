// Placeholder image if any URL fails
const PLACEHOLDER_IMG = "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";

// 100+ ingredients with image URLs (Wikimedia/Commons & similar)
const INGREDIENTS = [
  // VEGETABLES
  {name:"Tomato",img:"https://upload.wikimedia.org/wikipedia/commons/8/88/Bright_red_tomato_and_cross_section02.jpg"},
  {name:"Onion",img:"https://upload.wikimedia.org/wikipedia/commons/7/7b/Onion_on_White.JPG"},
  {name:"Garlic",img:"https://upload.wikimedia.org/wikipedia/commons/6/6c/Garlic_Bulb.jpg"},
  {name:"Potato",img:"https://upload.wikimedia.org/wikipedia/commons/a/ab/Patates.jpg"},
  {name:"Carrot",img:"https://upload.wikimedia.org/wikipedia/commons/4/4b/Carrots.jpg"},
  {name:"Cucumber",img:"https://upload.wikimedia.org/wikipedia/commons/9/96/Cucumber_on_white.jpg"},
  {name:"Spinach",img:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Spinach_leaves.jpg"},
  {name:"Broccoli",img:"https://upload.wikimedia.org/wikipedia/commons/0/03/Broccoli_and_cross_section_edit.jpg"},
  {name:"Cauliflower",img:"https://upload.wikimedia.org/wikipedia/commons/9/9f/Cauliflower.jpg"},
  {name:"Cabbage",img:"https://upload.wikimedia.org/wikipedia/commons/1/1d/Cabbage_and_cross_section_on_white.jpg"},
  {name:"Green Peas",img:"https://upload.wikimedia.org/wikipedia/commons/6/6b/Peas_in_pods_-_Studio.jpg"},
  {name:"Sweet Corn",img:"https://upload.wikimedia.org/wikipedia/commons/8/8b/Corncobs.jpg"},
  {name:"Mushroom",img:"https://upload.wikimedia.org/wikipedia/commons/0/0c/Button_mushroom.jpg"},
  {name:"Eggplant (Brinjal)",img:"https://upload.wikimedia.org/wikipedia/commons/0/04/Aubergine.jpg"},
  {name:"Zucchini",img:"https://upload.wikimedia.org/wikipedia/commons/2/27/Courgettes.JPG"},
  {name:"Pumpkin",img:"https://upload.wikimedia.org/wikipedia/commons/5/5a/Pumpkin.jpg"},
  {name:"Bell Pepper",img:"https://upload.wikimedia.org/wikipedia/commons/3/3c/Bell_pepper_%28Capsicum_annuum%29.jpg"},
  {name:"Green Chili",img:"https://upload.wikimedia.org/wikipedia/commons/6/6a/Green_chilli_peppers.jpg"},
  {name:"Ginger",img:"https://upload.wikimedia.org/wikipedia/commons/0/00/Ginger.jpg"},
  {name:"Okra (Ladyfinger)",img:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Bhindi_--_Okra.jpg"},
  {name:"Bitter Gourd",img:"https://upload.wikimedia.org/wikipedia/commons/7/71/Bitter_gourd.jpg"},
  {name:"Bottle Gourd",img:"https://upload.wikimedia.org/wikipedia/commons/0/00/Long_Bottle_Gourd.jpg"},
  {name:"Drumstick (Moringa)",img:"https://upload.wikimedia.org/wikipedia/commons/3/38/Moringa_pods.jpg"},
  {name:"Radish",img:"https://upload.wikimedia.org/wikipedia/commons/2/2f/Radish_White.jpg"},
  {name:"Beetroot",img:"https://upload.wikimedia.org/wikipedia/commons/1/1b/Beets-Bundle.jpg"},
  {name:"Coriander Leaves",img:"https://upload.wikimedia.org/wikipedia/commons/7/76/Coriander_leaves.jpg"},
  {name:"Mint Leaves",img:"https://upload.wikimedia.org/wikipedia/commons/6/6d/Mint-leaves-2007.jpg"},
  {name:"Curry Leaves",img:"https://upload.wikimedia.org/wikipedia/commons/0/03/Curry_leaves.jpg"},
  {name:"Spring Onion",img:"https://upload.wikimedia.org/wikipedia/commons/7/73/Spring_onion_on_white.jpg"},
  {name:"Fenugreek Leaves",img:"https://upload.wikimedia.org/wikipedia/commons/3/3c/Fenugreek_leaves.jpg"},
  {name:"Caigua (Ivy Gourd)",img:"https://upload.wikimedia.org/wikipedia/commons/9/9d/Ivy_gourd.jpg"},
  {name:"Sweet Potato",img:"https://upload.wikimedia.org/wikipedia/commons/6/6f/Sweet_potato.jpg"},
  {name:"Yam",img:"https://upload.wikimedia.org/wikipedia/commons/3/30/Dioscorea_alata.jpg"},
  {name:"Green Beans",img:"https://upload.wikimedia.org/wikipedia/commons/2/28/Green_beans.jpg"},
  {name:"Turnip",img:"https://upload.wikimedia.org/wikipedia/commons/5/5b/Turnip_2622027.jpg"},
  {name:"Celery",img:"https://upload.wikimedia.org/wikipedia/commons/6/6f/Celery.jpg"},
  {name:"Asparagus",img:"https://upload.wikimedia.org/wikipedia/commons/6/64/Asparagus-Bundle.jpg"},
  {name:"Lettuce",img:"https://upload.wikimedia.org/wikipedia/commons/5/5f/Iceberg_lettuce.jpg"},
  {name:"Kale",img:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Kale-Bundle.jpg"},

  // FRUITS
  {name:"Banana",img:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg"},
  {name:"Apple",img:"https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg"},
  {name:"Mango",img:"https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg"},
  {name:"Orange",img:"https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg"},
  {name:"Lemon",img:"https://upload.wikimedia.org/wikipedia/commons/c/c5/Lemon-Whole-Slice.jpg"},
  {name:"Pineapple",img:"https://upload.wikimedia.org/wikipedia/commons/c/cb/Pineapple_and_cross_section.jpg"},
  {name:"Papaya",img:"https://upload.wikimedia.org/wikipedia/commons/1/15/Papaya_cross_section_BNC.jpg"},
  {name:"Grapes",img:"https://upload.wikimedia.org/wikipedia/commons/1/13/Table_grapes_on_white.jpg"},
  {name:"Watermelon",img:"https://upload.wikimedia.org/wikipedia/commons/0/0b/Watermelon.jpg"},
  {name:"Pomegranate",img:"https://upload.wikimedia.org/wikipedia/commons/9/9f/Pomegranate.jpg"},
  {name:"Strawberry",img:"https://upload.wikimedia.org/wikipedia/commons/2/29/PerfectStrawberry.jpg"},
  {name:"Blueberry",img:"https://upload.wikimedia.org/wikipedia/commons/0/0b/Blueberries_.jpg"},
  {name:"Avocado",img:"https://upload.wikimedia.org/wikipedia/commons/5/5f/Avocado_with_cross_section.jpg"},
  {name:"Coconut",img:"https://upload.wikimedia.org/wikipedia/commons/2/2c/Coconut_and_cross_section.jpg"},
  {name:"Kiwi",img:"https://upload.wikimedia.org/wikipedia/commons/d/d3/Kiwi_aka.jpg"},
  {name:"Guava",img:"https://upload.wikimedia.org/wikipedia/commons/1/18/Guava_ID.jpg"},
  {name:"Dates",img:"https://upload.wikimedia.org/wikipedia/commons/3/36/Phoenix_dactylifera_dates.jpg"},
  {name:"Pear",img:"https://upload.wikimedia.org/wikipedia/commons/4/4b/Pear-Fruit.jpg"},
  {name:"Peach",img:"https://upload.wikimedia.org/wikipedia/commons/9/9e/Peach_and_cross_section.jpg"},
  {name:"Plum",img:"https://upload.wikimedia.org/wikipedia/commons/f/fb/Plums.jpg"},

  // MEAT / SEAFOOD / EGGS
  {name:"Chicken",img:"https://upload.wikimedia.org/wikipedia/commons/4/4e/Raw_Chicken.jpg"},
  {name:"Mutton",img:"https://upload.wikimedia.org/wikipedia/commons/f/f8/Raw_lamb_meat.jpg"},
  {name:"Beef",img:"https://upload.wikimedia.org/wikipedia/commons/7/71/Beef_meat.jpg"},
  {name:"Pork",img:"https://upload.wikimedia.org/wikipedia/commons/e/ed/Raw_pork_meat.jpg"},
  {name:"Fish",img:"https://upload.wikimedia.org/wikipedia/commons/d/d1/Fish_at_market.jpg"},
  {name:"Shrimp",img:"https://upload.wikimedia.org/wikipedia/commons/9/95/Shrimp_on_white.jpg"},
  {name:"Crab",img:"https://upload.wikimedia.org/wikipedia/commons/0/0e/Blue_crab.jpg"},
  {name:"Salmon",img:"https://upload.wikimedia.org/wikipedia/commons/1/1c/Salmon_raw.jpg"},
  {name:"Tuna",img:"https://upload.wikimedia.org/wikipedia/commons/1/1f/Tuna_Steak.jpg"},
  {name:"Egg",img:"https://upload.wikimedia.org/wikipedia/commons/7/7b/Eggs_in_a_carton.jpg"},

  // DAIRY
  {name:"Milk",img:"https://upload.wikimedia.org/wikipedia/commons/1/15/Glass_of_milk_on_tablecloth.jpg"},
  {name:"Butter",img:"https://upload.wikimedia.org/wikipedia/commons/5/5a/Butter.jpg"},
  {name:"Ghee",img:"https://upload.wikimedia.org/wikipedia/commons/e/e5/Ghee.jpg"},
  {name:"Yogurt (Curd)",img:"https://upload.wikimedia.org/wikipedia/commons/3/39/Yogurt_plain.jpg"},
  {name:"Paneer",img:"https://upload.wikimedia.org/wikipedia/commons/4/4e/Paneer_%28Indian_cheese%29.jpg"},
  {name:"Cheese",img:"https://upload.wikimedia.org/wikipedia/commons/3/3b/Assorted_cheeses.jpg"},
  {name:"Cream",img:"https://upload.wikimedia.org/wikipedia/commons/4/49/Cream_in_bowl.jpg"},
  {name:"Condensed Milk",img:"https://upload.wikimedia.org/wikipedia/commons/8/87/Condensed_milk.jpg"},

  // STAPLES / GRAINS / PULSES
  {name:"Rice",img:"https://upload.wikimedia.org/wikipedia/commons/6/6f/Rice.jpg"},
  {name:"Basmati Rice",img:"https://upload.wikimedia.org/wikipedia/commons/2/28/Basmati_rice.jpg"},
  {name:"Brown Rice",img:"https://upload.wikimedia.org/wikipedia/commons/3/3d/Brown_rice.jpg"},
  {name:"Wheat Flour (Atta)",img:"https://upload.wikimedia.org/wikipedia/commons/2/2c/Wheat_flour.jpg"},
  {name:"Maida (AP Flour)",img:"https://upload.wikimedia.org/wikipedia/commons/2/29/White_flour.jpg"},
  {name:"Semolina (Rava)",img:"https://upload.wikimedia.org/wikipedia/commons/7/78/Semolina.jpg"},
  {name:"Oats",img:"https://upload.wikimedia.org/wikipedia/commons/3/39/Rolled_oats.jpg"},
  {name:"Cornmeal",img:"https://upload.wikimedia.org/wikipedia/commons/e/ed/Cornmeal.jpg"},
  {name:"Quinoa",img:"https://upload.wikimedia.org/wikipedia/commons/b/b7/Red_and_white_Quinoa.jpg"},
  {name:"Barley",img:"https://upload.wikimedia.org/wikipedia/commons/0/06/Pearl_barley.jpg"},
  {name:"Bread",img:"https://upload.wikimedia.org/wikipedia/commons/0/07/Breadcloseup.jpg"},
  {name:"Pasta",img:"https://upload.wikimedia.org/wikipedia/commons/0/0d/Dry_pasta_closeup.jpg"},
  {name:"Noodles",img:"https://upload.wikimedia.org/wikipedia/commons/8/8b/Dry_noodles.jpg"},
  {name:"Vermicelli",img:"https://upload.wikimedia.org/wikipedia/commons/3/30/Vermicelli.jpg"},
  {name:"Lentils",img:"https://upload.wikimedia.org/wikipedia/commons/6/6f/Lentil_types.jpg"},
  {name:"Red Kidney Beans",img:"https://upload.wikimedia.org/wikipedia/commons/1/16/Kidney_beans.jpg"},
  {name:"Chickpeas",img:"https://upload.wikimedia.org/wikipedia/commons/5/5e/Chickpeas.jpg"},
  {name:"Black Gram (Urad)",img:"https://upload.wikimedia.org/wikipedia/commons/0/0d/Urad_dal.jpg"},
  {name:"Green Gram (Moong)",img:"https://upload.wikimedia.org/wikipedia/commons/9/9a/Green_gram.jpg"},
  {name:"Black Beans",img:"https://upload.wikimedia.org/wikipedia/commons/3/35/Black_beans.jpg"},
  {name:"Soybeans",img:"https://upload.wikimedia.org/wikipedia/commons/4/45/Soybeans.jpg"},
  {name:"Peanuts",img:"https://upload.wikimedia.org/wikipedia/commons/8/89/Peanuts_in_shell.jpg"},
  {name:"Poha (Flattened Rice)",img:"https://upload.wikimedia.org/wikipedia/commons/7/7b/Flattened_rice.jpg"},
  {name:"Ragi (Finger Millet)",img:"https://upload.wikimedia.org/wikipedia/commons/5/57/Finger_millet.jpg"},

  // OILS & CONDIMENTS
  {name:"Olive Oil",img:"https://upload.wikimedia.org/wikipedia/commons/8/8e/Olive_oil_in_bottle.jpg"},
  {name:"Vegetable Oil",img:"https://upload.wikimedia.org/wikipedia/commons/7/7d/Vegetable_oil_bottle.jpg"},
  {name:"Coconut Oil",img:"https://upload.wikimedia.org/wikipedia/commons/5/53/Coconut_oil.jpg"},
  {name:"Sunflower Oil",img:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Sunflower_oil.jpg"},
  {name:"Mustard Oil",img:"https://upload.wikimedia.org/wikipedia/commons/7/7f/Mustard_oil.jpg"},
  {name:"Sesame Oil",img:"https://upload.wikimedia.org/wikipedia/commons/7/7e/Sesame_oil.jpg"},
  {name:"Soy Sauce",img:"https://upload.wikimedia.org/wikipedia/commons/2/2b/Soy_sauce_bottle.jpg"},
  {name:"Tomato Ketchup",img:"https://upload.wikimedia.org/wikipedia/commons/7/7a/Ketchup.jpg"},
  {name:"Chili Sauce",img:"https://upload.wikimedia.org/wikipedia/commons/6/6b/Chili_sauce.jpg"},
  {name:"Mayonnaise",img:"https://upload.wikimedia.org/wikipedia/commons/0/09/Mayonnaise.jpg"},
  {name:"Vinegar",img:"https://upload.wikimedia.org/wikipedia/commons/8/80/Vinegar_bottles.jpg"},
  {name:"Hot Sauce",img:"https://upload.wikimedia.org/wikipedia/commons/4/48/Hot_sauce_bottle.jpg"},
  {name:"Barbecue Sauce",img:"https://upload.wikimedia.org/wikipedia/commons/8/8f/BBQ_sauce.jpg"},
  {name:"Honey",img:"https://upload.wikimedia.org/wikipedia/commons/0/0c/Honey.jpg"},
  {name:"Tamarind Paste",img:"https://upload.wikimedia.org/wikipedia/commons/7/78/Tamarind_paste.jpg"},
  {name:"Pickles",img:"https://upload.wikimedia.org/wikipedia/commons/2/2b/Pickle_Jars.jpg"},

  // SPICES & SEASONINGS
  {name:"Salt",img:"https://upload.wikimedia.org/wikipedia/commons/6/6e/Salt_crystals.jpg"},
  {name:"Sugar",img:"https://upload.wikimedia.org/wikipedia/commons/0/0b/Refined_sugar.jpg"},
  {name:"Black Pepper",img:"https://upload.wikimedia.org/wikipedia/commons/2/2b/Black_Pepper.jpg"},
  {name:"Cumin Seeds",img:"https://upload.wikimedia.org/wikipedia/commons/f/ff/Cumin_seeds.jpg"},
  {name:"Coriander Powder",img:"https://upload.wikimedia.org/wikipedia/commons/3/3a/Ground_coriander.jpg"},
  {name:"Coriander Seeds",img:"https://upload.wikimedia.org/wikipedia/commons/8/8f/Coriander_seeds.jpg"},
  {name:"Turmeric Powder",img:"https://upload.wikimedia.org/wikipedia/commons/5/5e/Turmeric_powder.jpg"},
  {name:"Red Chili Powder",img:"https://upload.wikimedia.org/wikipedia/commons/8/8c/Chili_powder.jpg"},
  {name:"Paprika",img:"https://upload.wikimedia.org/wikipedia/commons/5/5e/Paprika_closeup.jpg"},
  {name:"Cinnamon",img:"https://upload.wikimedia.org/wikipedia/commons/5/5d/Cinnamon_sticks.jpg"},
  {name:"Cardamom",img:"https://upload.wikimedia.org/wikipedia/commons/3/35/Cardamom_Pods.jpg"},
  {name:"Cloves",img:"https://upload.wikimedia.org/wikipedia/commons/4/49/Cloves.jpg"},
  {name:"Bay Leaf",img:"https://upload.wikimedia.org/wikipedia/commons/9/9e/Dried_bay_leaves.jpg"},
  {name:"Mustard Seeds",img:"https://upload.wikimedia.org/wikipedia/commons/e/ef/Mustard_seeds.jpg"},
  {name:"Fenugreek Seeds",img:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Fenugreek_seeds.jpg"},
  {name:"Fennel Seeds",img:"https://upload.wikimedia.org/wikipedia/commons/a/a2/Fennel_seeds.jpg"},
  {name:"Nigella (Kalonji)",img:"https://upload.wikimedia.org/wikipedia/commons/a/a5/Nigella_sativa_seeds.jpg"},
  {name:"Asafoetida (Hing)",img:"https://upload.wikimedia.org/wikipedia/commons/7/7d/Asafoetida.jpg"},
  {name:"Oregano",img:"https://upload.wikimedia.org/wikipedia/commons/7/76/Oregano.jpg"},
  {name:"Thyme",img:"https://upload.wikimedia.org/wikipedia/commons/4/44/Thyme-Bundle.jpg"},
  {name:"Rosemary",img:"https://upload.wikimedia.org/wikipedia/commons/1/1a/Rosemary-Bundle.jpg"},
  {name:"Basil",img:"https://upload.wikimedia.org/wikipedia/commons/5/5a/Basil-Bundle.jpg"},
  {name:"Curry Powder",img:"https://upload.wikimedia.org/wikipedia/commons/4/4e/Curry_powder.jpg"},
  {name:"Garam Masala",img:"https://upload.wikimedia.org/wikipedia/commons/0/0f/Garam_masala.jpg"},
  {name:"Saffron",img:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Saffron_threads.jpg"},
  {name:"Star Anise",img:"https://upload.wikimedia.org/wikipedia/commons/5/5f/Star_anise.jpg"},
  {name:"Nutmeg",img:"https://upload.wikimedia.org/wikipedia/commons/6/6e/Nutmeg_halves.jpg"},
  {name:"Mace",img:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Mace_spice.jpg"},
  {name:"Tamarind",img:"https://upload.wikimedia.org/wikipedia/commons/5/5a/Tamarind_fruit_pods.jpg"},
  {name:"Curry Leaves (Dry)",img:"https://upload.wikimedia.org/wikipedia/commons/9/92/Dried_curry_leaves.jpg"},

  // BAKING & MISC
  {name:"All-Purpose Flour",img:"https://upload.wikimedia.org/wikipedia/commons/2/29/White_flour.jpg"},
  {name:"Baking Powder",img:"https://upload.wikimedia.org/wikipedia/commons/6/60/Baking_powder.jpg"},
  {name:"Baking Soda",img:"https://upload.wikimedia.org/wikipedia/commons/9/97/Baking_soda.jpg"},
  {name:"Yeast",img:"https://upload.wikimedia.org/wikipedia/commons/3/34/Dry_yeast.jpg"},
  {name:"Vanilla Extract",img:"https://upload.wikimedia.org/wikipedia/commons/3/36/Vanilla_extract.jpg"},
  {name:"Cocoa Powder",img:"https://upload.wikimedia.org/wikipedia/commons/d/d8/Cocoa_Powder.jpg"},
  {name:"Chocolate Chips",img:"https://upload.wikimedia.org/wikipedia/commons/0/0e/Chocolate_chips.jpg"},
  {name:"Cornstarch",img:"https://upload.wikimedia.org/wikipedia/commons/d/d3/Corn_starch.jpg"},
  {name:"Jaggery",img:"https://upload.wikimedia.org/wikipedia/commons/4/4e/Jaggery_pieces.jpg"},
  {name:"Brown Sugar",img:"https://upload.wikimedia.org/wikipedia/commons/5/5b/Brown_sugar.jpg"},
  {name:"Tea Leaves",img:"https://upload.wikimedia.org/wikipedia/commons/8/8b/Loose_leaf_tea.jpg"},
  {name:"Coffee",img:"https://upload.wikimedia.org/wikipedia/commons/4/45/Coffee_beans.jpg"},
  {name:"Green Tea",img:"https://upload.wikimedia.org/wikipedia/commons/0/06/Green_tea_leaves.jpg"},
  {name:"Almonds",img:"https://upload.wikimedia.org/wikipedia/commons/8/89/Almonds.jpg"},
  {name:"Cashews",img:"https://upload.wikimedia.org/wikipedia/commons/0/0e/Cashews.jpg"},
  {name:"Walnuts",img:"https://upload.wikimedia.org/wikipedia/commons/0/05/Walnuts.jpg"},
  {name:"Raisins",img:"https://upload.wikimedia.org/wikipedia/commons/5/5e/Raisins.jpg"},
  {name:"Pistachios",img:"https://upload.wikimedia.org/wikipedia/commons/9/9e/Pistachios_in_shell.jpg"},
  {name:"Sesame Seeds",img:"https://upload.wikimedia.org/wikipedia/commons/4/4a/Sesame_seeds.jpg"}
];



// ---------- DOM ----------
const ingredientList = document.getElementById("ingredientList");
const searchBar = document.getElementById("searchBar");
const dropzone = document.getElementById("dropzone");
const resetBtn = document.getElementById("resetBtn");
const sendBtn = document.getElementById("sendBtn");
const emptyMsg = document.getElementById("emptyMsg");
const noResults = document.getElementById("noResults");
const resultBox = document.getElementById("result");

// Utility: debounce
function debounce(fn, delay=200){
  let t; return (...args)=>{ clearTimeout(t); t=setTimeout(()=>fn(...args), delay); };
}


// Create a card DOM
function createCard(item, {draggable=true, removable=false} = {}){
  const card = document.createElement("div");
  card.className = "card" + (removable ? " removable" : "");
  if (draggable) card.draggable = true;

  const img = document.createElement("img");
  img.loading = "lazy";
  img.src = item.img || PLACEHOLDER_IMG;
  img.onerror = () => { img.src = PLACEHOLDER_IMG; };

  const label = document.createElement("div");
  label.className = "label";
  label.textContent = item.name;

  card.append(img, label);

  if (draggable){
    card.addEventListener("dragstart", (e)=>{
      e.dataTransfer.setData("text/plain", item.name);
    });
  }

  // NEW: Allow tap-to-add on mobile (or desktop)
  if (!removable && !alreadySelected(item.name)) {
    card.addEventListener("click", ()=>{
      if (alreadySelected(item.name)) return;
      const newCard = createCard(item, {draggable:false, removable:true});
      dropzone.appendChild(newCard);
    });
  }

  if (removable){
    card.title = "Click to remove";
    card.addEventListener("click", ()=> {
      card.remove();
    });
  }

  return card;
}


// Show search results
function renderSearch(term){
  ingredientList.innerHTML = "";
  if (!term){
    emptyMsg.hidden = false;
    noResults.hidden = true;
    return;
  }
  emptyMsg.hidden = true;

  const q = term.trim().toLowerCase();
  const matched = INGREDIENTS.filter(x => x.name.toLowerCase().includes(q));

  if (matched.length === 0){
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;

  matched.forEach(item => {
    const card = createCard(item, {draggable:true});
    ingredientList.appendChild(card);
  });
}

// Prevent duplicates in dropzone
function alreadySelected(name){
  return Array.from(dropzone.querySelectorAll(".label")).some(el => el.textContent === name);
}

// Drag over & drop handlers
dropzone.addEventListener("dragover", (e)=>{
  e.preventDefault();
  dropzone.classList.add("dragover");
});
dropzone.addEventListener("dragleave", ()=>{
  dropzone.classList.remove("dragover");
});
dropzone.addEventListener("drop", (e)=>{
  e.preventDefault();
  dropzone.classList.remove("dragover");
  const name = e.dataTransfer.getData("text/plain");
  if (!name) return;
  if (alreadySelected(name)) return;
  const item = INGREDIENTS.find(x => x.name === name) || {name, img: PLACEHOLDER_IMG};
  const card = createCard(item, {draggable:false, removable:true});
  dropzone.appendChild(card);
});

// Search input (debounced)
searchBar.addEventListener("input", debounce(()=>{
  renderSearch(searchBar.value);
}, 150));

// Reset
resetBtn.addEventListener("click", ()=>{
  dropzone.innerHTML = "";
  searchBar.value = "";
  ingredientList.innerHTML = "";
  emptyMsg.hidden = false;
  noResults.hidden = true;
  resultBox.hidden = true;
  resultBox.innerHTML = "";
});

// “Find Recipe” (placeholder for now)
sendBtn.addEventListener("click", ()=>{
  const selected = Array.from(dropzone.querySelectorAll(".label")).map(x => x.textContent);
  if (selected.length === 0){
    resultBox.hidden = false;
    resultBox.innerHTML = "<strong>Please add some ingredients first.</strong>";
    return;
  }
  // Placeholder output (can hook to AI later)
  resultBox.hidden = false;
  resultBox.innerHTML = `
    <div><strong>Ingredients:</strong> ${selected.join(", ")}</div>
    <ol style="margin:8px 0 0 18px;">
      <li>Prep: wash, peel, and chop the ingredients.</li>
      <li>Sauté aromatics (onion/garlic/ginger) in oil.</li>
      <li>Add remaining items, spices, and salt; cook until tender.</li>
      <li>Adjust seasoning and serve hot.</li>
    </ol>
  `;
});
// Initial state
emptyMsg.hidden = false;


