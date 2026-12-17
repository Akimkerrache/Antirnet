export const registerFormControls = [
  {
    name: "userName",
    label: "Nom d'utilisateur",
    placeholder: "Enter your user name",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "phone",
    label: "Phone",
    placeholder: "Enter your phone number",
    componentType: "input",
    type: "number",
  },
  {
    name: "password",
    label: "Mot de passe",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginFormControls = [
  {
    name: "identifier",
    label: "Email or Phone",
    placeholder: "Enter your email or phone number",
    componentType: "input",
    type: "text",
  },
  {
    name: "password",
    label: "Mot de passe",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];
export const addProductFormElements = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product title",
  },
  {
    label: "Category",
    name: "category",
    componentType: "select",
    options: [],
  },
  {
    label: "Brand",
    name: "brand",
    componentType: "input",
    type: "text",
    placeholder: "Enter brand name",
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price (optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
  {
    label: "Promo Type",
    name: "promoType",
    componentType: "select",
    options: [
      { id: "normal", label: "Normal" },
      { id: "promoted", label: "Promoted" },
      { id: "todays_deal", label: "Today's Deal" },
      { id: "best_sales", label: "Best Sales" },
    ],
  },
];

export const shoppingViewHeaderMenuItems = [
  {
    id: "home",
    label: "Accueil",
    path: "/shop/home",
  },
  {
    id: "products",
    label: "Produits",
    path: "/shop/listing",
  },

  {
    id: "search",
    label: "Recherche",
    path: "/shop/search",
  },
  {
    id: "contact",
    label: "Contact",
    path: "/shop/contact",
  },
];

export const categoryOptionsMap = {
  men: "رجال",
  women: "نساء",
  kids: "أطفال",
  accessories: "إكسسوارات",
  footwear: "أحذية",
};

export const brandOptionsMap = {
  nike: "Nike",
  adidas: "Adidas",
  puma: "Puma",
  levi: "Levi",
  zara: "Zara",
  "h&m": "H&M",
};

export const filterOptions = {
  category: [
    { id: "men", label: "رجال" },
    { id: "women", label: "نساء" },
    { id: "kids", label: "أطفال" },
    { id: "accessories", label: "إكسسوارات" },
    { id: "footwear", label: "أحذية" },
  ],
  brand: [
    { id: "nike", label: "Nike" },
    { id: "adidas", label: "Adidas" },
    { id: "puma", label: "Puma" },
    { id: "levi", label: "Levi's" },
    { id: "zara", label: "Zara" },
    { id: "h&m", label: "H&M" },
  ],
};

export const sortOptions = [
  { id: "price-lowtohigh", label: "Prix: moins cher" },
  { id: "price-hightolow", label: "Prix: plus cher" },
  { id: "title-atoz", label: "A → Z" },
  { id: "title-ztoa", label: "Z → A" },
];

export const addressFormControls = [
  {
    label: "Address",
    name: "address",
    componentType: "input",
    type: "text",
    placeholder: "Enter your address",
  },
  {
    label: "City",
    name: "city",
    componentType: "input",
    type: "text",
    placeholder: "Enter your city",
  },
  {
    label: "Postal Code",
    name: "postalCode",
    componentType: "input",
    type: "text",
    placeholder: "Enter your postal code",
  },
  {
    label: "Phone",
    name: "phone",
    componentType: "input",
    type: "text",
    placeholder: "Enter your phone number",
  },
  {
    label: "Note",
    name: "note",
    componentType: "textarea",
    placeholder: "Enter any additional note",
  },
];
