/* EDIT IMAGES AND TEXT HERE. Paths are relative to lillys.html.
   image  = jar mockup (collection + final showcase)
   detail = ingredient close-up (product cards)
   treatment = colour behind the close-up */
const p = (id,name,arabic,description,weight,category,treatment,image,detail) => ({
  id,name,arabic,description,weight,category,treatment,
  image, detail
});
window.LILLYS = {
  logo: "assets/lillys/logo.png",
  hero: "assets/lillys/oat-hero.png",
  feature: "assets/lillys/bite.webp",
  products: [
    p("choco","Choco Oat Bites","قطع الشوفان بالشوكولا الداكنة","Rich in fiber","190g","Oat bites","#f6d9c4","assets/lillys/milk choco oat bites.png","assets/lillys/choco-detail.webp"),
    {...p("choco-oat-bag","Choco Oat Bites Bag","قطع الشوفان بالشوكولا","Vegan, gluten free, low fat, high in fiber","45g","Oat bites","#bce9e5","assets/lillys/choco oat bites-bag (1).png","assets/lillys/choco oat bites-bag (1).png"),identityOnly:true},
    p("oat","Oat Bites","قطع الشوفان","No added sugar","190g","Oat bites","#d9e6dc","assets/lillys/oat.png","assets/lillys/oat-detail.webp"),
    p("peanut","Peanut Protein Bites","قطع البروتين بالفول السوداني","Peanut bites in the Lilly’s range","190g","Peanut","#f5dfb8","assets/lillys/peanut.png","assets/lillys/peanut-detail.webp"),
    {...p("choco-protein","Choco Protein Bites","قطع البروتين بالشوكولا","18g protein per serving","190g","Protein bites","#e4e2de","assets/lillys/choco protein bites.png","assets/lillys/choco protein bites.png"),identityOnly:true},
    p("apple","Dried Apple Cinnamon","تفاح مجفف بالقرفة","Dried apple with cinnamon","95g","Dried fruit","#eed3bd","assets/lillys/apple cinnamon.png","assets/lillys/apple-detail.webp"),
    p("dates","Choco Dates with Almonds","تمر بالشوكولا واللوز","Chocolate dates with almonds","190g","Dates","#f2cfc4","assets/lillys/choco orange.png","assets/lillys/dates-detail.webp")
  ]
};
