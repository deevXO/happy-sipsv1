export interface MenuItem {
  name: string
  price: string
  category: string
  description: string
  servings: string
  image: string
}

// Helper function to format price
function formatPrice(price1?: string, price2?: string, price3?: string, price4?: string, price5?: string): string {
  const prices = [price1, price2, price3, price4, price5].filter(Boolean)
  return prices.join(" / ")
}

// Helper function to format servings based on portion type
function formatServings(portionType: string, price1?: string, price2?: string, price3?: string, price4?: string, price5?: string): string {
  const prices = [price1, price2, price3, price4, price5].filter(Boolean)
  if (prices.length === 1) return `1 ${portionType}`
  if (prices.length === 2) {
    if (portionType === "serving") return "6 pieces / 12 pieces"
    if (portionType === "bowl") return "Half / Full"
    if (portionType === "plate") return "Half / Full"
    if (portionType === "glass") return "Regular / Large"
    return "Small / Large"
  }
  if (prices.length === 3) {
    if (portionType === "glass") return "Small / Regular / Large"
    return "Small / Medium / Large"
  }
  if (prices.length === 4) {
    if (portionType === "glass") return "Small / Regular / Large / Extra Large"
    return "Small / Medium / Large / Extra Large"
  }
  if (prices.length === 5) {
    if (portionType === "glass") return "Small / Regular / Large / Extra Large / Jumbo"
    return "Small / Medium / Large / Extra Large / Jumbo"
  }
  return portionType
}

// Helper function to get image URL
function getImageUrl(query: string): string {
  return `https://images.unsplash.com/photo-${Math.random().toString(36).substring(7)}?w=600&h=400&fit=crop&q=80`
}

export const menuCategories = [
  "Burger",
  "Pasta (Veg)",
  "Manchurian (Veg)",
  "Momos (Veg)",
  "Paneer Momos",
  "Noodles (Veg)",
  "Maggie",
  "Chaap",
  "Potatos",
  "Rolls",
  "Tikka",
  "Rice (Veg)",
  "Shakes",
  "Chicken Dry & Gravy",
  "Chicken Burger",
  "Chicken Pasta",
  "Chilli Potato Chicken",
  "Egg Noodles",
  "Egg Fried Rice",
  "Chicken Fried Rice",
  "Chicken Noodles",
  "Soups",
  "Manchurian Momos",
]

export const menuData: MenuItem[] = [
  // Burger
  { 
    name: "Veg Burger", 
    price: formatPrice("40"),
    category: "Burger",
    description: "Crispy vegetable patty with fresh lettuce, tomatoes, onions, and our special sauce in a soft bun",
    servings: formatServings("serving", "40"),
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop"
  },
  { 
    name: "Paneer Burger", 
    price: formatPrice("60"),
    category: "Burger",
    description: "Spiced paneer patty with mint chutney, fresh veggies, and cheese in a toasted bun",
    servings: formatServings("serving", "60"),
    image: "https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=600&h=400&fit=crop"
  },
  { 
    name: "Cheese Burger", 
    price: formatPrice("70"),
    category: "Burger",
    description: "Double cheese with crispy veg patty, lettuce, tomatoes, and special sauce",
    servings: formatServings("serving", "70"),
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop"
  },

  // Pasta (Veg)
  { 
    name: "Veg Red Sauce Pasta", 
    price: formatPrice("70", "100"),
    category: "Pasta (Veg)",
    description: "Penne pasta tossed in tangy tomato sauce with mixed vegetables and Italian herbs",
    servings: formatServings("bowl", "70", "100"),
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop"
  },

  // Manchurian (Veg)
  { 
    name: "Chilli Paneer", 
    price: formatPrice("100", "150"),
    category: "Manchurian (Veg)",
    description: "Crispy paneer cubes in hot chilli sauce with bell peppers and onions",
    servings: formatServings("bowl", "100", "150"),
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96a?w=600&h=400&fit=crop"
  },
  { 
    name: "Chilli Gobhi", 
    price: formatPrice("100"),
    category: "Manchurian (Veg)",
    description: "Crispy cauliflower florets tossed in spicy chilli sauce with vegetables",
    servings: formatServings("bowl", "100"),
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96a?w=600&h=400&fit=crop"
  },

  // Momos (Veg)
  { 
    name: "Steam", 
    price: formatPrice("30", "50"),
    category: "Momos (Veg)",
    description: "Soft steamed dumplings filled with fresh vegetables and aromatic spices",
    servings: formatServings("serving", "30", "50"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Fried", 
    price: formatPrice("40", "60"),
    category: "Momos (Veg)",
    description: "Crispy golden fried momos with vegetable filling, served with spicy chutney",
    servings: formatServings("serving", "40", "60"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Soyabean", 
    price: formatPrice("50", "80"),
    category: "Momos (Veg)",
    description: "Protein-rich soyabean filling in soft momos, steamed to perfection",
    servings: formatServings("serving", "50", "80"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "KFC Kurkure", 
    price: formatPrice("50", "90"),
    category: "Momos (Veg)",
    description: "Crispy kurkure-coated momos with spicy masala, a unique twist on classic momos",
    servings: formatServings("serving", "50", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Tandoori", 
    price: formatPrice("60", "90"),
    category: "Momos (Veg)",
    description: "Tandoori-marinated momos grilled to perfection with smoky flavors",
    servings: formatServings("serving", "60", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Afghani", 
    price: formatPrice("70", "100"),
    category: "Momos (Veg)",
    description: "Rich and creamy momos in white sauce with cashew and cream base",
    servings: formatServings("serving", "70", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Achari", 
    price: formatPrice("60", "90"),
    category: "Momos (Veg)",
    description: "Tangy and spicy momos with pickle masala, a perfect blend of flavors",
    servings: formatServings("serving", "60", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chilli", 
    price: formatPrice("60", "90"),
    category: "Momos (Veg)",
    description: "Spicy momos tossed in chilli sauce with bell peppers and onions",
    servings: formatServings("serving", "60", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Gravy", 
    price: formatPrice("70", "90"),
    category: "Momos (Veg)",
    description: "Steamed momos served in rich, spicy gravy with vegetables",
    servings: formatServings("serving", "70", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Peri Peri", 
    price: formatPrice("80"),
    category: "Momos (Veg)",
    description: "Hot and spicy peri peri flavored momos with a tangy kick",
    servings: formatServings("serving", "80"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Fried Malai", 
    price: formatPrice("90"),
    category: "Momos (Veg)",
    description: "Crispy fried momos in creamy malai sauce with rich flavors",
    servings: formatServings("serving", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Creamy Malai", 
    price: formatPrice("110"),
    category: "Momos (Veg)",
    description: "Steamed momos in rich, creamy malai sauce with cashews and cream",
    servings: formatServings("serving", "110"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Honey Chilli", 
    price: formatPrice("70", "100"),
    category: "Momos (Veg)",
    description: "Sweet and spicy combination - crispy momos tossed in honey chilli sauce",
    servings: formatServings("serving", "70", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Happy Sips Special Momos", 
    price: formatPrice("130"),
    category: "Momos (Veg)",
    description: "Our signature dish - special filling with premium ingredients and secret spices",
    servings: formatServings("serving", "130"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Paneer Momos
  { 
    name: "PANEER - Steam", 
    price: formatPrice("40", "70"),
    category: "Paneer Momos",
    description: "Soft steamed momos filled with spiced paneer and fresh herbs",
    servings: formatServings("serving", "40", "70"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Fried", 
    price: formatPrice("50", "80"),
    category: "Paneer Momos",
    description: "Crispy golden fried momos with paneer filling, served with chutney",
    servings: formatServings("serving", "50", "80"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Tandoori", 
    price: formatPrice("60", "100"),
    category: "Paneer Momos",
    description: "Tandoori-marinated paneer momos grilled with smoky flavors",
    servings: formatServings("serving", "60", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Afghani", 
    price: formatPrice("70", "110"),
    category: "Paneer Momos",
    description: "Rich and creamy paneer momos in white sauce with cashew base",
    servings: formatServings("serving", "70", "110"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Achari", 
    price: formatPrice("60", "100"),
    category: "Paneer Momos",
    description: "Tangy paneer momos with pickle masala and aromatic spices",
    servings: formatServings("serving", "60", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Chilli", 
    price: formatPrice("60", "100"),
    category: "Paneer Momos",
    description: "Spicy paneer momos tossed in chilli sauce with vegetables",
    servings: formatServings("serving", "60", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Paneer Gravy", 
    price: formatPrice("70", "90"),
    category: "Paneer Momos",
    description: "Steamed paneer momos served in rich, spicy gravy",
    servings: formatServings("serving", "70", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Peri Peri", 
    price: formatPrice("80", "100"),
    category: "Paneer Momos",
    description: "Hot peri peri flavored paneer momos with a tangy kick",
    servings: formatServings("serving", "80", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Fried Malai", 
    price: formatPrice("80", "110"),
    category: "Paneer Momos",
    description: "Crispy fried paneer momos in creamy malai sauce",
    servings: formatServings("serving", "80", "110"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Creamy Malai", 
    price: formatPrice("90", "120"),
    category: "Paneer Momos",
    description: "Steamed paneer momos in rich, creamy malai sauce",
    servings: formatServings("serving", "90", "120"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "PANEER - Honey Chilli", 
    price: formatPrice("100", "140"),
    category: "Paneer Momos",
    description: "Sweet and spicy paneer momos in honey chilli sauce",
    servings: formatServings("serving", "100", "140"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Noodles (Veg)
  { 
    name: "Veg Noodles", 
    price: formatPrice("40", "60"),
    category: "Noodles (Veg)",
    description: "Stir-fried noodles with fresh vegetables and soy sauce",
    servings: formatServings("bowl", "40", "60"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Chilli Garlic Noodles", 
    price: formatPrice("50", "70"),
    category: "Noodles (Veg)",
    description: "Spicy noodles with garlic, chilli, and mixed vegetables",
    servings: formatServings("bowl", "50", "70"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Singapore Noodles", 
    price: formatPrice("60", "80"),
    category: "Noodles (Veg)",
    description: "Curry-flavored thin noodles with vegetables and aromatic spices",
    servings: formatServings("bowl", "60", "80"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Hakka Noodles", 
    price: formatPrice("70", "90"),
    category: "Noodles (Veg)",
    description: "Classic Hakka-style noodles with vegetables and light soy sauce",
    servings: formatServings("bowl", "70", "90"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Sezwan Noodles", 
    price: formatPrice("60", "80"),
    category: "Noodles (Veg)",
    description: "Spicy Schezwan noodles with vegetables and red chilli sauce",
    servings: formatServings("bowl", "60", "80"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Paneer Noodles", 
    price: formatPrice("70", "100"),
    category: "Noodles (Veg)",
    description: "Stir-fried noodles with paneer cubes and mixed vegetables",
    servings: formatServings("bowl", "70", "100"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Mushroom Noodles", 
    price: formatPrice("70", "90"),
    category: "Noodles (Veg)",
    description: "Noodles with fresh mushrooms, vegetables, and soy sauce",
    servings: formatServings("bowl", "70", "90"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Special Happy Sips Noodles", 
    price: formatPrice("100", "150"),
    category: "Noodles (Veg)",
    description: "Our special recipe with premium vegetables, paneer, and secret sauce",
    servings: formatServings("bowl", "100", "150"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },

  // Maggie
  { 
    name: "Veg Maggie", 
    price: formatPrice("50"),
    category: "Maggie",
    description: "Classic instant noodles with vegetables and our special masala",
    servings: formatServings("bowl", "50"),
    image: "https://images.unsplash.com/photo-1612929633736-8fe44f7ec841?w=600&h=400&fit=crop"
  },
  { 
    name: "Paneer Maggie", 
    price: formatPrice("70"),
    category: "Maggie",
    description: "Maggie noodles with paneer cubes, vegetables, and spices",
    servings: formatServings("bowl", "70"),
    image: "https://images.unsplash.com/photo-1612929633736-8fe44f7ec841?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Maggie", 
    price: formatPrice("80"),
    category: "Maggie",
    description: "Maggie noodles with scrambled eggs and vegetables",
    servings: formatServings("bowl", "80"),
    image: "https://images.unsplash.com/photo-1612929633736-8fe44f7ec841?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Maggie", 
    price: formatPrice("90"),
    category: "Maggie",
    description: "Maggie noodles with tender chicken pieces and vegetables",
    servings: formatServings("bowl", "90"),
    image: "https://images.unsplash.com/photo-1612929633736-8fe44f7ec841?w=600&h=400&fit=crop"
  },

  // Chaap
  { 
    name: "Fried Malai Chaap", 
    price: formatPrice("80", "130"),
    category: "Chaap",
    description: "Crispy fried soya chaap in creamy malai sauce with rich flavors",
    servings: formatServings("serving", "80", "130"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chilli Chaap", 
    price: formatPrice("100", "140"),
    category: "Chaap",
    description: "Spicy soya chaap tossed in chilli sauce with bell peppers",
    servings: formatServings("serving", "100", "140"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Kurkure Chaap", 
    price: "20 / 1 piece",
    category: "Chaap",
    description: "Crispy kurkure-coated soya chaap with spicy masala. ₹20 per piece.",
    servings: "1 piece",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Fry Chaap", 
    price: "20 / 1 piece",
    category: "Chaap",
    description: "Deep-fried soya chaap with spices and herbs. ₹20 per piece.",
    servings: "1 piece",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Salt & Pepper", 
    price: formatPrice("100", "180"),
    category: "Chaap",
    description: "Crispy vegetables and chaap tossed in salt and pepper seasoning",
    servings: formatServings("serving", "100", "180"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Sweet Corn Salt & Pepper", 
    price: formatPrice("100", "180"),
    category: "Chaap",
    description: "Crispy sweet corn tossed in salt and pepper with herbs",
    servings: formatServings("serving", "100", "180"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Potatos
  { 
    name: "French Fries", 
    price: formatPrice("30", "50"),
    category: "Potatos",
    description: "Golden crispy potato fries, perfectly seasoned and served hot",
    servings: formatServings("serving", "30", "50"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },
  { 
    name: "Peri Peri Fries", 
    price: formatPrice("40", "70"),
    category: "Potatos",
    description: "Crispy fries tossed in spicy peri peri seasoning",
    servings: formatServings("serving", "40", "70"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },
  { 
    name: "Creamy Fries", 
    price: formatPrice("50", "80"),
    category: "Potatos",
    description: "Crispy fries topped with creamy sauce and herbs",
    servings: formatServings("serving", "50", "80"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },
  { 
    name: "Chilli Potato", 
    price: formatPrice("50", "80"),
    category: "Potatos",
    description: "Crispy potato chunks tossed in spicy chilli sauce with onions",
    servings: formatServings("serving", "50", "80"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },
  { 
    name: "Honey Chilli Potato", 
    price: formatPrice("60", "90"),
    category: "Potatos",
    description: "Sweet and spicy combination - crispy potatoes in honey chilli sauce",
    servings: formatServings("serving", "60", "90"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },
  { 
    name: "Chilli Potato Paneer", 
    price: formatPrice("70", "100"),
    category: "Potatos",
    description: "Crispy potatoes and paneer tossed in spicy chilli sauce",
    servings: formatServings("serving", "70", "100"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },
  { 
    name: "Chilli Potato Sweet Corn", 
    price: formatPrice("80", "110"),
    category: "Potatos",
    description: "Crispy potatoes and sweet corn tossed in spicy chilli sauce",
    servings: formatServings("serving", "80", "110"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },
  { 
    name: "Chilli Potato Mushroom", 
    price: formatPrice("100", "140"),
    category: "Potatos",
    description: "Crispy potatoes and mushrooms tossed in spicy chilli sauce",
    servings: formatServings("serving", "100", "140"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },

  // Rolls
  { 
    name: "Spring Roll", 
    price: formatPrice("20", "40"),
    category: "Rolls",
    description: "Crispy spring rolls with fresh vegetables and spices",
    servings: formatServings("serving", "20", "40"),
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Spring Roll", 
    price: formatPrice("30", "50"),
    category: "Rolls",
    description: "Crispy vegetarian spring rolls with mixed vegetables",
    servings: formatServings("serving", "30", "50"),
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Roll", 
    price: formatPrice("40"),
    category: "Rolls",
    description: "Fresh vegetables wrapped in soft paratha with spices",
    servings: formatServings("serving", "40"),
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop"
  },
  { 
    name: "Paneer Roll", 
    price: formatPrice("70"),
    category: "Rolls",
    description: "Spiced paneer with vegetables wrapped in paratha",
    servings: formatServings("serving", "70"),
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop"
  },
  { 
    name: "D. Egg Roll", 
    price: formatPrice("50"),
    category: "Rolls",
    description: "Scrambled eggs with fresh vegetables wrapped in soft paratha",
    servings: formatServings("serving", "50"),
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Roll", 
    price: formatPrice("70"),
    category: "Rolls",
    description: "Spiced chicken pieces with vegetables wrapped in paratha",
    servings: formatServings("serving", "70"),
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop"
  },
  { 
    name: "D. Egg Chicken Roll", 
    price: formatPrice("80"),
    category: "Rolls",
    description: "Combination of scrambled eggs and chicken with vegetables in paratha",
    servings: formatServings("serving", "80"),
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop"
  },

  // Tikka
  { 
    name: "Paneer Tikka", 
    price: formatPrice("90", "130"),
    category: "Tikka",
    description: "Tandoori-marinated paneer cubes grilled with bell peppers and onions",
    servings: formatServings("serving", "90", "130"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Paneer Malai Tikka", 
    price: formatPrice("100", "140"),
    category: "Tikka",
    description: "Creamy malai-marinated paneer tikka, grilled to perfection",
    servings: formatServings("serving", "100", "140"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Paneer Achari Tikka", 
    price: formatPrice("90", "150"),
    category: "Tikka",
    description: "Tangy achari-marinated paneer tikka with pickle flavors",
    servings: formatServings("serving", "90", "150"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Tandoori Mushroom", 
    price: formatPrice("90", "150"),
    category: "Tikka",
    description: "Tandoori-marinated mushrooms grilled to perfection",
    servings: formatServings("serving", "90", "150"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Tandoori Achari Mushroom", 
    price: formatPrice("100", "150"),
    category: "Tikka",
    description: "Achari-marinated mushrooms grilled with tangy pickle flavors",
    servings: formatServings("serving", "100", "150"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Tandoori Malai Chaap", 
    price: formatPrice("80", "100"),
    category: "Tikka",
    description: "Creamy malai-marinated soya chaap, grilled and served with mint chutney",
    servings: formatServings("serving", "80", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Tandoori Achari Chaap", 
    price: formatPrice("70", "90"),
    category: "Tikka",
    description: "Achari-marinated soya chaap grilled with tangy pickle flavors",
    servings: formatServings("serving", "70", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Rice (Veg)
  { 
    name: "Veg Fried Rice", 
    price: formatPrice("60", "90"),
    category: "Rice (Veg)",
    description: "Stir-fried basmati rice with fresh vegetables and soy sauce",
    servings: formatServings("plate", "60", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Chilli Garlic Fried Rice", 
    price: formatPrice("70", "100"),
    category: "Rice (Veg)",
    description: "Spicy fried rice with garlic, chilli, and mixed vegetables",
    servings: formatServings("plate", "70", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Singapore Fried Rice", 
    price: formatPrice("80", "110"),
    category: "Rice (Veg)",
    description: "Curry-flavored fried rice with vegetables and aromatic spices",
    servings: formatServings("plate", "80", "110"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Paneer Fried Rice", 
    price: formatPrice("80", "110"),
    category: "Rice (Veg)",
    description: "Fried rice with paneer cubes and mixed vegetables",
    servings: formatServings("plate", "80", "110"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Sezwan Fried Rice", 
    price: formatPrice("70", "90"),
    category: "Rice (Veg)",
    description: "Spicy Schezwan fried rice with vegetables and red chilli sauce",
    servings: formatServings("plate", "70", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Special Happy Sips Fried Rice", 
    price: formatPrice("100", "150"),
    category: "Rice (Veg)",
    description: "Our special recipe with premium vegetables, paneer, and secret sauce",
    servings: formatServings("plate", "100", "150"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Shakes
  { 
    name: "Chocolate Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Rich chocolate milkshake with chocolate syrup and ice cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Vanilla Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Creamy vanilla milkshake with ice cream, topped with whipped cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Butter Scotch Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Sweet butterscotch milkshake with caramel flavor and ice cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Pineapple Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Fresh pineapple milkshake with real fruit and ice cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Cheeku Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Creamy cheeku (sapodilla) milkshake with real fruit and ice cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Blueberry Shake", 
    price: formatPrice("60", "80", "100", "120", "150"),
    category: "Shakes",
    description: "Fresh blueberry milkshake with real berries and ice cream",
    servings: formatServings("glass", "60", "80", "100", "120", "150"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Litchi Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Refreshing litchi milkshake with real fruit pulp and ice cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Kesar Pista Shake", 
    price: formatPrice("60", "80", "100", "120", "150"),
    category: "Shakes",
    description: "Rich kesar pista milkshake with saffron and pistachio flavors",
    servings: formatServings("glass", "60", "80", "100", "120", "150"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Black Currant Shake", 
    price: formatPrice("60", "80", "100", "120", "150"),
    category: "Shakes",
    description: "Tangy black currant milkshake with real fruit and ice cream",
    servings: formatServings("glass", "60", "80", "100", "120", "150"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Oreo Shake", 
    price: formatPrice("60", "80", "100", "120", "150"),
    category: "Shakes",
    description: "Creamy milkshake with crushed Oreo cookies and ice cream",
    servings: formatServings("glass", "60", "80", "100", "120", "150"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "KitKat Shake", 
    price: formatPrice("80", "110", "130", "150", "200"),
    category: "Shakes",
    description: "Rich milkshake with KitKat chunks and chocolate flavor",
    servings: formatServings("glass", "80", "110", "130", "150", "200"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Banana Shake", 
    price: formatPrice("50", "60", "70", "80", "120"),
    category: "Shakes",
    description: "Creamy banana milkshake with fresh bananas and ice cream",
    servings: formatServings("glass", "50", "60", "70", "80", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Kiwi Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Fresh kiwi milkshake with real fruit and ice cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Badam Shake", 
    price: formatPrice("40", "50", "60", "70", "120"),
    category: "Shakes",
    description: "Rich almond milkshake with badam flavor and ice cream",
    servings: formatServings("glass", "40", "50", "60", "70", "120"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Apple Shake", 
    price: formatPrice("60", "80", "100", "120", "140"),
    category: "Shakes",
    description: "Fresh apple milkshake with real fruit and ice cream",
    servings: formatServings("glass", "60", "80", "100", "120", "140"),
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop"
  },
  { 
    name: "Cold Coffee", 
    price: formatPrice("50", "70", "90", "110", "140"),
    category: "Shakes",
    description: "Iced coffee with milk, sugar, and ice cream, topped with foam",
    servings: formatServings("glass", "50", "70", "90", "110", "140"),
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop"
  },

  // Chicken Dry & Gravy
  { 
    name: "Chilli Chicken", 
    price: formatPrice("100", "150"),
    category: "Chicken Dry & Gravy",
    description: "Crispy chicken pieces tossed in spicy chilli sauce with bell peppers",
    servings: formatServings("bowl", "100", "150"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Honey Chilli Chicken", 
    price: formatPrice("110", "160"),
    category: "Chicken Dry & Gravy",
    description: "Sweet and spicy chicken in honey chilli sauce",
    servings: formatServings("bowl", "110", "160"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Manchurian", 
    price: formatPrice("120", "170"),
    category: "Chicken Dry & Gravy",
    description: "Crispy chicken in tangy, spicy Indo-Chinese sauce",
    servings: formatServings("bowl", "120", "170"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Garlic Chicken", 
    price: formatPrice("100", "160"),
    category: "Chicken Dry & Gravy",
    description: "Garlic-flavored chicken with aromatic spices",
    servings: formatServings("bowl", "100", "160"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Lemon Chicken", 
    price: formatPrice("100", "160"),
    category: "Chicken Dry & Gravy",
    description: "Tangy lemon-flavored chicken with fresh herbs",
    servings: formatServings("bowl", "100", "160"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Salt & Pepper", 
    price: formatPrice("100", "180"),
    category: "Chicken Dry & Gravy",
    description: "Crispy chicken tossed in salt and pepper seasoning",
    servings: formatServings("bowl", "100", "180"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Crispy Chicken", 
    price: formatPrice("100", "180"),
    category: "Chicken Dry & Gravy",
    description: "Extra crispy fried chicken with spices",
    servings: formatServings("bowl", "100", "180"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Lollipop", 
    price: formatPrice("100", "180"),
    category: "Chicken Dry & Gravy",
    description: "Crispy chicken lollipops with spicy masala",
    servings: formatServings("bowl", "100", "180"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Drum of Heaven", 
    price: formatPrice("100", "180"),
    category: "Chicken Dry & Gravy",
    description: "Special chicken drumsticks in heavenly sauce",
    servings: formatServings("bowl", "100", "180"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Chicken Burger
  { 
    name: "Egg Burger", 
    price: formatPrice("50"),
    category: "Chicken Burger",
    description: "Scrambled eggs with fresh vegetables in a soft bun",
    servings: formatServings("serving", "50"),
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Burger", 
    price: formatPrice("60"),
    category: "Chicken Burger",
    description: "Spiced chicken patty with fresh veggies and sauce in a bun",
    servings: formatServings("serving", "60"),
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Egg Burger", 
    price: formatPrice("70"),
    category: "Chicken Burger",
    description: "Combination of chicken and egg with vegetables in a bun",
    servings: formatServings("serving", "70"),
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop"
  },

  // Chicken Pasta
  { 
    name: "Chicken Red Sauce Pasta", 
    price: formatPrice("80", "120"),
    category: "Chicken Pasta",
    description: "Penne pasta with chicken in tangy tomato sauce",
    servings: formatServings("bowl", "80", "120"),
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken White Sauce Pasta", 
    price: formatPrice("90", "140"),
    category: "Chicken Pasta",
    description: "Creamy white sauce pasta with tender chicken pieces",
    servings: formatServings("bowl", "90", "140"),
    image: "https://images.unsplash.com/photo-1598866594230-a9c76adf912e?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Pink Sauce Pasta", 
    price: formatPrice("90", "140"),
    category: "Chicken Pasta",
    description: "Delicious blend of red and white sauce with chicken",
    servings: formatServings("bowl", "90", "140"),
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop"
  },

  // Chilli Potato Chicken
  { 
    name: "Chilli Potato Chicken", 
    price: formatPrice("80", "140"),
    category: "Chilli Potato Chicken",
    description: "Crispy potatoes and chicken tossed in spicy chilli sauce",
    servings: formatServings("bowl", "80", "140"),
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop"
  },

  // Egg Noodles
  { 
    name: "Egg Noodles", 
    price: formatPrice("60", "90"),
    category: "Egg Noodles",
    description: "Stir-fried noodles with scrambled eggs and vegetables",
    servings: formatServings("bowl", "60", "90"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Chilli Garlic Noodles", 
    price: formatPrice("70", "100"),
    category: "Egg Noodles",
    description: "Spicy noodles with eggs, garlic, and chilli",
    servings: formatServings("bowl", "70", "100"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Singapore Noodles", 
    price: formatPrice("80", "110"),
    category: "Egg Noodles",
    description: "Curry-flavored noodles with scrambled eggs",
    servings: formatServings("bowl", "80", "110"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Hakka Noodles", 
    price: formatPrice("80", "110"),
    category: "Egg Noodles",
    description: "Classic Hakka-style noodles with eggs",
    servings: formatServings("bowl", "80", "110"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Sezwan Noodles", 
    price: formatPrice("80", "110"),
    category: "Egg Noodles",
    description: "Spicy Schezwan noodles with scrambled eggs",
    servings: formatServings("bowl", "80", "110"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },

  // Egg Fried Rice
  { 
    name: "Egg Fried Rice", 
    price: formatPrice("70", "100"),
    category: "Egg Fried Rice",
    description: "Stir-fried rice with scrambled eggs and vegetables",
    servings: formatServings("plate", "70", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Chilli Garlic Fried Rice", 
    price: formatPrice("80", "120"),
    category: "Egg Fried Rice",
    description: "Spicy fried rice with eggs, garlic, and chilli",
    servings: formatServings("plate", "80", "120"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Sezwan Fried Rice", 
    price: formatPrice("80", "110"),
    category: "Egg Fried Rice",
    description: "Spicy Schezwan fried rice with scrambled eggs",
    servings: formatServings("plate", "80", "110"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Egg Singapore Fried Rice", 
    price: formatPrice("80", "120"),
    category: "Egg Fried Rice",
    description: "Curry-flavored fried rice with scrambled eggs",
    servings: formatServings("plate", "80", "120"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Chicken Fried Rice
  { 
    name: "Chicken Fried Rice", 
    price: formatPrice("70", "100"),
    category: "Chicken Fried Rice",
    description: "Stir-fried rice with tender chicken pieces and vegetables",
    servings: formatServings("plate", "70", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Chilli Garlic Fried Rice", 
    price: formatPrice("80", "120"),
    category: "Chicken Fried Rice",
    description: "Spicy fried rice with chicken, garlic, and chilli",
    servings: formatServings("plate", "80", "120"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Singapore Fried Rice", 
    price: formatPrice("80", "120"),
    category: "Chicken Fried Rice",
    description: "Curry-flavored fried rice with chicken pieces",
    servings: formatServings("plate", "80", "120"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Sezwan Fried Rice", 
    price: formatPrice("70", "110"),
    category: "Chicken Fried Rice",
    description: "Spicy Schezwan fried rice with chicken",
    servings: formatServings("plate", "70", "110"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Special Happy Sips Fried Rice", 
    price: formatPrice("100", "140"),
    category: "Chicken Fried Rice",
    description: "Our special recipe with premium chicken and secret sauce",
    servings: formatServings("plate", "100", "140"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Chicken Noodles
  { 
    name: "Chicken Noodles", 
    price: formatPrice("80", "120"),
    category: "Chicken Noodles",
    description: "Stir-fried noodles with tender chicken pieces",
    servings: formatServings("bowl", "80", "120"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Chilli Garlic Noodles", 
    price: formatPrice("90", "130"),
    category: "Chicken Noodles",
    description: "Spicy noodles with chicken, garlic, and chilli",
    servings: formatServings("bowl", "90", "130"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Singapore Noodles", 
    price: formatPrice("90", "130"),
    category: "Chicken Noodles",
    description: "Curry-flavored noodles with chicken pieces",
    servings: formatServings("bowl", "90", "130"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Sezwan Noodles", 
    price: formatPrice("90", "130"),
    category: "Chicken Noodles",
    description: "Spicy Schezwan noodles with chicken",
    servings: formatServings("bowl", "90", "130"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Hakka Noodles", 
    price: formatPrice("100", "140"),
    category: "Chicken Noodles",
    description: "Classic Hakka-style noodles with chicken",
    servings: formatServings("bowl", "100", "140"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Special Happy Sips Noodles", 
    price: formatPrice("120", "160"),
    category: "Chicken Noodles",
    description: "Our special recipe with premium chicken and secret sauce",
    servings: formatServings("bowl", "120", "160"),
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop"
  },

  // Soups
  { 
    name: "Veg Soup", 
    price: formatPrice("50"),
    category: "Soups",
    description: "Hot and comforting vegetable soup with fresh herbs",
    servings: formatServings("bowl", "50"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Hot & Sour", 
    price: formatPrice("70"),
    category: "Soups",
    description: "Tangy and spicy hot & sour vegetable soup",
    servings: formatServings("bowl", "70"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Manchow", 
    price: formatPrice("80"),
    category: "Soups",
    description: "Spicy Indo-Chinese vegetable manchow soup",
    servings: formatServings("bowl", "80"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Thukpa", 
    price: formatPrice("100"),
    category: "Soups",
    description: "Tibetan-style noodle soup with vegetables",
    servings: formatServings("bowl", "100"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Veg Sweet Corn", 
    price: formatPrice("70"),
    category: "Soups",
    description: "Creamy sweet corn soup with vegetables",
    servings: formatServings("bowl", "70"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Soup", 
    price: formatPrice("60"),
    category: "Soups",
    description: "Hot and comforting chicken soup with fresh herbs",
    servings: formatServings("bowl", "60"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Hot & Sour", 
    price: formatPrice("80"),
    category: "Soups",
    description: "Tangy and spicy hot & sour chicken soup",
    servings: formatServings("bowl", "80"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Manchow", 
    price: formatPrice("90"),
    category: "Soups",
    description: "Spicy Indo-Chinese chicken manchow soup",
    servings: formatServings("bowl", "90"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Thukpa", 
    price: formatPrice("120"),
    category: "Soups",
    description: "Tibetan-style noodle soup with chicken",
    servings: formatServings("bowl", "120"),
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },

  // Manchurian Momos
  { 
    name: "Veg Manchurian Momos", 
    price: formatPrice("70"),
    category: "Manchurian Momos",
    description: "Steamed momos served in tangy manchurian sauce (8 pcs)",
    servings: "8 pieces",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Paneer Manchurian Momos", 
    price: formatPrice("80"),
    category: "Manchurian Momos",
    description: "Paneer momos served in tangy manchurian sauce (8 pcs)",
    servings: "8 pieces",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Soyabean Manchurian Momos", 
    price: formatPrice("70"),
    category: "Manchurian Momos",
    description: "Soyabean momos served in tangy manchurian sauce (8 pcs)",
    servings: "8 pieces",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
  { 
    name: "Chicken Manchurian Momos", 
    price: formatPrice("100"),
    category: "Manchurian Momos",
    description: "Chicken momos served in tangy manchurian sauce (8 pcs)",
    servings: "8 pieces",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop"
  },
]
