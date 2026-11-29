// Drinks: small and medium prices. A price of 0 means that size is not sold.
var drinks = [
  { name: "Americano", category: "Coffee", small: 110, medium: 130 },
  { name: "Latte", category: "Coffee", small: 125, medium: 150 },
  { name: "Coconut Blended Coffee", category: "Coffee", small: 140, medium: 165 },
  { name: "Espresso", category: "Coffee", small: 115, medium: 130 },
  { name: "Cold Brew", category: "Coffee", small: 140, medium: 160 },
  { name: "Salted Cream Coffee", category: "Coffee", small: 145, medium: 165 },
  { name: "Iced Milk Coffee", category: "Coffee", small: 120, medium: 140 },
  { name: "White Coffee", category: "Coffee", small: 150, medium: 170 },

  { name: "Mocha Frappe", category: "Frappe", small: 145, medium: 165 },
  { name: "White Chocolate Mocha", category: "Frappe", small: 175, medium: 185 },
  { name: "Salted Caramel Frappe", category: "Frappe", small: 180, medium: 190 },
  { name: "Matcha Frappe", category: "Frappe", small: 190, medium: 205 },
  { name: "Strawberry", category: "Frappe", small: 190, medium: 205 },

  { name: "Classic", category: "Milk Tea", small: 110, medium: 120 },
  { name: "Matcha", category: "Milk Tea", small: 130, medium: 150 },
  { name: "Choco", category: "Milk Tea", small: 120, medium: 140 },
  { name: "Brown Sugar", category: "Milk Tea", small: 0, medium: 150 },
  { name: "Thai", category: "Milk Tea", small: 130, medium: 150 },

  { name: "Matcha Latte", category: "Matcha", small: 150, medium: 170 },
  { name: "Strawberry Matcha", category: "Matcha", small: 160, medium: 180 },
  { name: "Mango Matcha", category: "Matcha", small: 160, medium: 180 },

  { name: "Lychee", category: "Refreshments", small: 130, medium: 160 },
  { name: "Cucumber", category: "Refreshments", small: 130, medium: 160 },
  { name: "Strawberry Milk", category: "Refreshments", small: 140, medium: 155 },
  { name: "Choco Oreo", category: "Refreshments", small: 170, medium: 185 },
  { name: "Green Apple", category: "Refreshments", small: 120, medium: 135 }
];

// Food: one price each. These are sample prices, change them to your own.
var foods = [
  { name: "Carbonara", category: "Pasta", price: 195, desc: "Creamy sauce with bacon and parmesan." },
  { name: "Spaghetti Bolognese", category: "Pasta", price: 185, desc: "Slow-cooked meat sauce." },
  { name: "Creamy Pesto Chicken Pasta", category: "Pasta", price: 205, desc: "Basil pesto, cream and grilled chicken." },

  { name: "Tapsilog", category: "Breakfast", price: 175, desc: "Beef tapa, garlic rice and fried egg." },
  { name: "Longsilog", category: "Breakfast", price: 150, desc: "Sweet longganisa, garlic rice and fried egg." },
  { name: "Pancakes with Maple Syrup", category: "Breakfast", price: 140, desc: "Three fluffy pancakes with butter." },

  { name: "Club Sandwich", category: "Sandwiches", price: 165, desc: "Chicken, bacon, egg and lettuce on toast." },
  { name: "Grilled Cheese", category: "Sandwiches", price: 120, desc: "Melted cheese on buttered bread." },
  { name: "Chicken Salad Sandwich", category: "Sandwiches", price: 150, desc: "Chicken salad with cucumber." },

  { name: "Chicken Katsu Rice", category: "Main Meals", price: 210, desc: "Crispy chicken cutlet with rice and sauce." },
  { name: "Beef Tapa Rice Bowl", category: "Main Meals", price: 220, desc: "Marinated beef over rice with egg." },
  { name: "Pork Sisig Rice", category: "Main Meals", price: 195, desc: "Sizzling chopped pork with rice." },

  { name: "Chocolate Lava Cake", category: "Desserts", price: 140, desc: "Warm cake with a melted chocolate center." },
  { name: "Leche Flan", category: "Desserts", price: 110, desc: "Creamy caramel custard." },
  { name: "Cheesecake Slice", category: "Desserts", price: 150, desc: "Classic baked cheesecake." },
  { name: "Chocolate Chip Cookie", category: "Desserts", price: 75, desc: "Chewy cookie with chocolate chunks." },

  { name: "Butter Croissant", category: "Breads", price: 85, desc: "Flaky and buttery, baked fresh." },
  { name: "Ube Ensaymada", category: "Breads", price: 110, desc: "Soft bread with ube cream and cheese." },
  { name: "Pandesal (6 pieces)", category: "Breads", price: 60, desc: "Warm Filipino bread rolls." },
  { name: "Cheese Roll", category: "Breads", price: 70, desc: "Soft roll filled with cheese." },
  { name: "Garlic Bread", category: "Breads", price: 90, desc: "Toasted with garlic butter." }
];

// The lowest price of an item (small size if it is sold, otherwise medium)
function startPrice(item) {
  if (item.price) { return item.price; }
  if (item.small > 0) { return item.small; }
  return item.medium;
}

// The price as text, for showing on the page
function priceText(item) {
  if (item.price) { return "&#8369;" + item.price; }
  if (item.small > 0) { return "Small &#8369;" + item.small + " | Medium &#8369;" + item.medium; }
  return "Medium &#8369;" + item.medium;
}
