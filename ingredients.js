// Дані інгредієнтів.
// name — назва для інтерфейсу (українською), en — опис для запиту до генератора зображень.
// type: "single" — обрати одне (радіокнопки), "multi" — обрати кілька (чекбокси).
// required: true — у групі завжди має бути вибраний елемент.

window.INGREDIENT_GROUPS = [
  {
    id: "bun",
    title: "Булочка",
    type: "single",
    required: true,
    items: [
      { id: "sesame", name: "З кунжутом", en: "classic sesame seed bun" },
      { id: "brioche", name: "Бріош", en: "glossy golden brioche bun" },
      { id: "black", name: "Чорна", en: "black charcoal bun" },
      { id: "pretzel", name: "Претцель", en: "dark salted pretzel bun" }
    ]
  },
  {
    id: "patty",
    title: "Котлета",
    type: "single",
    required: true,
    items: [
      { id: "beef", name: "Яловича", en: "juicy grilled beef patty" },
      { id: "double", name: "Подвійна яловича", en: "two stacked juicy beef patties" },
      { id: "chicken", name: "Курка в паніровці", en: "crispy breaded fried chicken fillet" },
      { id: "plant", name: "Рослинна", en: "plant-based vegetarian patty" }
    ]
  },
  {
    id: "cheese",
    title: "Сир",
    type: "multi",
    items: [
      { id: "cheddar", name: "Чедер", en: "melted cheddar cheese" },
      { id: "mozzarella", name: "Моцарела", en: "stretchy mozzarella" },
      { id: "blue", name: "Блакитний сир", en: "crumbled blue cheese" },
      { id: "swiss", name: "Ементаль", en: "slice of swiss cheese with holes" }
    ]
  },
  {
    id: "extras",
    title: "Додатки",
    type: "multi",
    items: [
      { id: "bacon", name: "Бекон", en: "crispy bacon strips" },
      { id: "egg", name: "Яйце", en: "fried egg with runny yolk" },
      { id: "onion-rings", name: "Цибулеві кільця", en: "crunchy fried onion rings" },
      { id: "mushrooms", name: "Гриби", en: "sauteed mushrooms" },
      { id: "avocado", name: "Авокадо", en: "sliced avocado" }
    ]
  },
  {
    id: "veggies",
    title: "Овочі",
    type: "multi",
    items: [
      { id: "lettuce", name: "Салат", en: "fresh green lettuce" },
      { id: "tomato", name: "Помідор", en: "ripe tomato slices" },
      { id: "red-onion", name: "Червона цибуля", en: "red onion rings" },
      { id: "pickles", name: "Мариновані огірки", en: "dill pickle slices" },
      { id: "jalapeno", name: "Халапеньо", en: "sliced jalapeno peppers" }
    ]
  },
  {
    id: "sauces",
    title: "Соуси",
    type: "multi",
    items: [
      { id: "ketchup", name: "Кетчуп", en: "ketchup" },
      { id: "mustard", name: "Гірчиця", en: "yellow mustard" },
      { id: "mayo", name: "Майонез", en: "creamy mayonnaise" },
      { id: "bbq", name: "Барбекю", en: "smoky barbecue sauce" },
      { id: "garlic", name: "Часниковий", en: "white garlic sauce" }
    ]
  }
];
