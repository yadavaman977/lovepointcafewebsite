
const photos = {
  pizza:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=75',
  momo:
    'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=75',
  noodles:
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=75',
  shake:
    'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=75',
  tea:
    'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=75',
  coffee:
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=75',
  burger:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=75',
  roll:
    'https://images.unsplash.com/photo-1626700051175-6810d2c6d6f4?auto=format&fit=crop&w=800&q=75',
  fries:
    'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=75',
  chicken:
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=75',
  drinks:
    'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=75',
}

const section = (category, image, items) => ({
  category,
  image,
  items: items.map(([name, price]) => ({ name, price })),
})

const fullMenuData = [
  section('Regular Pizza', photos.pizza, [
    ['Margherita Pizza', 400],
    ['Mix Veg Pizza', 500],
    ['Chicken Pizza', 500],
  ]),

  section('Special Tea', photos.tea, [
    ['Coconut Tea', 70],
    ['Chocolate Tea', 80],
    ['Matka Tea', 60],
  ]),

  section('Special Starter', photos.momo, [
    ['Matka Mo:Mo (Veg)', 200],
    ['Matka Mo:Mo (Non-Veg)', 250],
  ]),

  section('Kulhad Pizza', photos.pizza, [
    ['Veg Kulhad Pizza', 160],
    ['Chicken Kulhad Pizza', 200],
    ['Paneer Kulhad Pizza', 250],
  ]),

  section('Mo:Mo', photos.momo, [
    ['Steam Mo:Mo (Veg)', 100],
    ['Steam Mo:Mo (Non-Veg)', 140],
    ['Fry Mo:Mo (Veg)', 150],
    ['Fry Mo:Mo (Non-Veg)', 180],
    ['Jhol Mo:Mo (Veg)', 170],
    ['Jhol Mo:Mo (Non-Veg)', 200],
    ['Kotheri Mo:Mo (Veg)', 170],
    ['Kotheri Mo:Mo (Non-Veg)', 200],
    ['Chilli Mo:Mo (Veg)', 230],
    ['Chilli Mo:Mo (Non-Veg)', 280],
    ['Kurkure Mo:Mo (Veg)', 250],
    ['Kurkure Mo:Mo (Non-Veg)', 300],
  ]),

  section('Chowmein', photos.noodles, [
    ['Veg Chowmein', 100],
    ['Egg Chowmein', 130],
    ['Chicken Chowmein', 150],
    ['Special Mix Chowmein', 230],
  ]),

  section('Shake', photos.shake, [
    ['Chocolate Milk Shake', 200],
    ['Oreo Milk Shake', 230],
    ['Kitkat Milk Shake', 250],
  ]),

  section('Matka Tea', photos.tea, [
    ['Matka Normal Tea', 40],
    ['Matka Ginger Tea', 50],
    ['Matka Elaichi Tea', 50],
    ['Matka Masala Tea', 50],
    ['Matka Chocolate Tea', 80],
    ['Matka Kesar Tea', 100],
  ]),

  section('Milk Tea', photos.tea, [
    ['Normal Tea', 25],
    ['Ginger Tea', 30],
    ['Elaichi Tea', 30],
    ['Masala Tea', 40],
    ['Chocolate Tea', 40],
    ['Kesar Tea', 60],
  ]),

  section('Burger & Sandwich', photos.burger, [
    ['Veg Burger', 130],
    ['Chicken Cheese Burger', 180],
    ['Veg Cheese Sandwich', 130],
    ['Chicken Cheese Sandwich', 180],
  ]),

  section('Maggi', photos.noodles, [
    ['Masala Maggi', 120],
    ['Sweet Corn Maggi', 150],
    ['Egg Maggi', 170],
  ]),

  section('Katti Roll', photos.roll, [
    ['Veg Roll', 120],
    ['Egg Roll', 150],
    ['Paneer Roll', 230],
    ['Chicken Roll', 200],
    ['Chicken Egg Roll', 250],
  ]),

  section('Snacks', photos.fries, [
    ['Sweet Corn Fry', 150],
    ['Piro Aloo', 200],
    ['French Fries', 150],
    ['Peri Peri French Fries', 200],
    ['Crispy Chilli Potato', 250],
    ['Honey Chilli Potato', 280],
    ['Mustang Aloo', 250],
    ['Paneer Chilli', 350],
    ['Paneer Pakoda', 250],
    ['Onion Pakoda', 180],
    ['Daal Pakoda', 150],
    ['Veg Pakoda', 100],
    ['Chatpate', 80],
    ['Nimki Chaat', 150],
    ['Waiwai Sadeko', 100],
    ['Waiwai Fry/Jhol', 120],
    ['Waiwai Fry/Jhol with Egg', 180],
    ['Egg Omelette', 60],
  ]),

  section('Chicken Item', photos.chicken, [
    ['Chicken Roast', 250],
    ['Chicken Pakoda', 200],
    ['Chicken Sausage (2 Pcs.)', 150],
    ['Chicken Hot Wings (2 Pcs.)', 250],
    ['Chicken Chilli', 350],
    ['Chicken Lollipop (3 Pcs.)', 350],
    ['Chicken Gravy', 250],
  ]),

  section('Coffee', photos.coffee, [
    ['Black Coffee', 70],
    ['Milk Coffee', 100],
    ['Strong Coffee', 120],
    ['Chocolate Coffee', 150],
    ['Cold Coffee', 170],
    ['Chocolate Cold Coffee', 200],
  ]),

  section('Hot Drinks', photos.tea, [
    ['Black Tea', 25],
    ['Ginger Tea', 30],
    ['Lemon Tea', 50],
    ['Green Tea', 60],
  ]),

  section('Cold Drinks', photos.drinks, [
    ['Water', 30],
    ['Frooti', 30],
    ['Coke/Sprite/Fanta/Dew', 80],
    ['Masala Coke/Sprite/Dew', 150],
    ['Red Bull', 140],
    ['Extreme', 160],
  ]),

]

export default fullMenuData
