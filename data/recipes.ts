import type { Recipe } from "@/types/recipe";

export const RECIPES: Recipe[] = [
  {
    id: "omelette-epinards",
    title: "Omelette aux épinards",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/a7/Nargesi_omelette.jpg",
    time: 15,
    servings: 2,
    ingredients: [
      { name: "Œufs", quantity: 4, unit: "pièce(s)" },
      { name: "Épinards", quantity: 150, unit: "g" },
      { name: "Lait", quantity: 50, unit: "ml" },
      { name: "Fromage", quantity: 50, unit: "g" },
    ],
    steps: [
      "Battre les œufs avec le lait et une pincée de sel.",
      "Faire revenir les épinards dans une poêle chaude jusqu'à ce qu'ils réduisent.",
      "Verser les œufs battus sur les épinards et laisser cuire à feu doux.",
      "Ajouter le fromage râpé, plier l'omelette et servir chaud.",
    ],
  },
  {
    id: "riz-au-lait",
    title: "Riz au lait vanillé",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/40/Kheer_with_condensed_milk..JPG",
    time: 40,
    servings: 4,
    ingredients: [
      { name: "Riz", quantity: 200, unit: "g" },
      { name: "Lait", quantity: 500, unit: "ml" },
      { name: "Sucre", quantity: 80, unit: "g" },
      { name: "Vanille", quantity: 1, unit: "pièce(s)" },
    ],
    steps: [
      "Porter le lait à ébullition avec la vanille.",
      "Ajouter le riz et le sucre, mélanger.",
      "Laisser mijoter à feu doux 30 minutes en remuant régulièrement.",
      "Servir tiède ou froid selon votre préférence.",
    ],
  },
  {
    id: "salade-tomates-mozzarella",
    title: "Salade tomates mozzarella",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b1/Caprese-1_(tigher_crop).jpg",
    time: 10,
    servings: 2,
    ingredients: [
      { name: "Tomates", quantity: 4, unit: "pièce(s)" },
      { name: "Mozzarella", quantity: 200, unit: "g" },
      { name: "Basilic", quantity: 1, unit: "paquet" },
      { name: "Huile d'olive", quantity: 2, unit: "pièce(s)" },
    ],
    steps: [
      "Couper les tomates et la mozzarella en tranches.",
      "Disposer en alternance sur une assiette.",
      "Ajouter les feuilles de basilic et arroser d'huile d'olive.",
      "Saler, poivrer et servir frais.",
    ],
  },
  {
    id: "pancakes",
    title: "Pancakes moelleux",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg",
    time: 20,
    servings: 3,
    ingredients: [
      { name: "Farine", quantity: 250, unit: "g" },
      { name: "Œufs", quantity: 2, unit: "pièce(s)" },
      { name: "Lait", quantity: 300, unit: "ml" },
      { name: "Sucre", quantity: 30, unit: "g" },
    ],
    steps: [
      "Mélanger la farine, le sucre et une pincée de sel.",
      "Ajouter les œufs puis le lait progressivement en fouettant.",
      "Faire cuire des petites louches de pâte dans une poêle chaude.",
      "Retourner dès que des bulles apparaissent et cuire l'autre face.",
    ],
  },
  {
    id: "poulet-roti-legumes",
    title: "Poulet rôti aux légumes",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/d9/Max's_Roasted_Chicken_-_Evan_Swigart.jpg",
    time: 60,
    servings: 4,
    ingredients: [
      { name: "Poulet", quantity: 1, unit: "pièce(s)" },
      { name: "Tomates", quantity: 3, unit: "pièce(s)" },
      { name: "Oignon", quantity: 2, unit: "pièce(s)" },
      { name: "Ail", quantity: 2, unit: "pièce(s)" },
    ],
    steps: [
      "Préchauffer le four à 200°C.",
      "Disposer le poulet et les légumes coupés dans un plat.",
      "Arroser d'huile d'olive, saler et poivrer.",
      "Enfourner 50 minutes en arrosant régulièrement.",
    ],
  },
  {
    id: "yaourt-fruits-miel",
    title: "Yaourt aux fruits et miel",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Joghurt.jpg",
    time: 5,
    servings: 1,
    ingredients: [
      { name: "Yaourt", quantity: 2, unit: "pièce(s)" },
      { name: "Miel", quantity: 20, unit: "g" },
      { name: "Banane", quantity: 1, unit: "pièce(s)" },
    ],
    steps: [
      "Couper la banane en rondelles.",
      "Verser le yaourt dans un bol.",
      "Ajouter la banane et un filet de miel.",
      "Déguster aussitôt.",
    ],
  },
  {
    id: "ratatouille",
    title: "Ratatouille provençale",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/37/Ratatouille_home_cooked.jpg",
    time: 45,
    servings: 4,
    ingredients: [
      { name: "Tomates", quantity: 4, unit: "pièce(s)" },
      { name: "Courgette", quantity: 2, unit: "pièce(s)" },
      { name: "Aubergine", quantity: 1, unit: "pièce(s)" },
      { name: "Poivron", quantity: 1, unit: "pièce(s)" },
      { name: "Oignon", quantity: 1, unit: "pièce(s)" },
      { name: "Ail", quantity: 2, unit: "pièce(s)" },
    ],
    steps: [
      "Couper tous les légumes en cubes réguliers.",
      "Faire revenir l'oignon et l'ail dans l'huile d'olive.",
      "Ajouter les légumes et laisser mijoter à feu doux 35 minutes.",
      "Rectifier l'assaisonnement et servir chaud ou tiède.",
    ],
  },
  {
    id: "soupe-oignon",
    title: "Soupe à l'oignon gratinée",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Soupe_%C3%A0_l%27oignon.jpg/3840px-Soupe_%C3%A0_l%27oignon.jpg",
    time: 50,
    servings: 4,
    ingredients: [
      { name: "Oignon", quantity: 4, unit: "pièce(s)" },
      { name: "Beurre", quantity: 30, unit: "g" },
      { name: "Farine", quantity: 20, unit: "g" },
      { name: "Fromage", quantity: 100, unit: "g" },
      { name: "Pain", quantity: 2, unit: "pièce(s)" },
    ],
    steps: [
      "Émincer les oignons et les faire fondre dans le beurre 20 minutes.",
      "Saupoudrer de farine, mélanger puis mouiller avec de l'eau ou du bouillon.",
      "Laisser mijoter 20 minutes à couvert.",
      "Verser dans des bols, couvrir de pain et de fromage, puis gratiner au four.",
    ],
  },
  {
    id: "quiche-lorraine",
    title: "Quiche lorraine",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/43/Quiche_de_Lorraine.jpg",
    time: 45,
    servings: 6,
    ingredients: [
      { name: "Pâte brisée", quantity: 1, unit: "pièce(s)" },
      { name: "Œufs", quantity: 3, unit: "pièce(s)" },
      { name: "Lardons", quantity: 200, unit: "g" },
      { name: "Crème fraîche", quantity: 200, unit: "ml" },
      { name: "Fromage", quantity: 100, unit: "g" },
    ],
    steps: [
      "Préchauffer le four à 200°C et foncer un moule avec la pâte brisée.",
      "Faire revenir les lardons quelques minutes.",
      "Battre les œufs avec la crème fraîche, saler et poivrer.",
      "Répartir les lardons et le fromage sur la pâte, verser l'appareil et enfourner 30 minutes.",
    ],
  },
  {
    id: "carbonara",
    title: "Pâtes à la carbonara",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/33/Espaguetis_carbonara.jpg",
    time: 25,
    servings: 4,
    ingredients: [
      { name: "Pâtes", quantity: 300, unit: "g" },
      { name: "Œufs", quantity: 3, unit: "pièce(s)" },
      { name: "Lardons", quantity: 150, unit: "g" },
      { name: "Parmesan", quantity: 80, unit: "g" },
    ],
    steps: [
      "Faire cuire les pâtes dans l'eau bouillante salée.",
      "Faire dorer les lardons dans une poêle sans matière grasse.",
      "Battre les œufs avec le parmesan et du poivre.",
      "Égoutter les pâtes, mélanger avec les lardons hors du feu puis ajouter l'appareil aux œufs.",
    ],
  },
  {
    id: "curry-pois-chiches",
    title: "Curry de pois chiches et légumes",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/8e/Chana_masala.jpg",
    time: 30,
    servings: 4,
    ingredients: [
      { name: "Pois chiches", quantity: 400, unit: "g" },
      { name: "Tomates", quantity: 2, unit: "pièce(s)" },
      { name: "Oignon", quantity: 1, unit: "pièce(s)" },
      { name: "Lait de coco", quantity: 400, unit: "ml" },
      { name: "Curry", quantity: 1, unit: "paquet" },
    ],
    steps: [
      "Faire revenir l'oignon émincé dans un peu d'huile.",
      "Ajouter les tomates coupées et la poudre de curry, cuire 5 minutes.",
      "Ajouter les pois chiches et le lait de coco.",
      "Laisser mijoter 15 minutes et servir avec du riz.",
    ],
  },
  {
    id: "tarte-tatin",
    title: "Tarte Tatin aux pommes",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/16/Franse_tarte_tatin.jpg",
    time: 50,
    servings: 6,
    ingredients: [
      { name: "Pommes", quantity: 6, unit: "pièce(s)" },
      { name: "Pâte brisée", quantity: 1, unit: "pièce(s)" },
      { name: "Sucre", quantity: 100, unit: "g" },
      { name: "Beurre", quantity: 50, unit: "g" },
    ],
    steps: [
      "Préchauffer le four à 180°C.",
      "Préparer un caramel avec le sucre et le beurre directement dans le moule.",
      "Disposer les pommes épluchées et coupées en quartiers sur le caramel.",
      "Recouvrir de pâte brisée, enfourner 35 minutes puis démouler aussitôt à l'envers.",
    ],
  },
];
