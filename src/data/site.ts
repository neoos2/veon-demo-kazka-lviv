// All texts, numbers and contacts come from veon/client.json (facts and products_services).
export const contacts = {
  phoneHref: "tel:+380969960499",
  phoneLabel: "+38 (096) 99-604-99",
  instagram: "https://www.instagram.com/kazkalviv_v/",
  facebook: "https://www.facebook.com/prokatditylviv",
  address: "Львів, вул. Литвиненка,\u00A03",
  map: "https://www.google.com/maps/search/?api=1&query=%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C+%D0%B2%D1%83%D0%BB.+%D0%9B%D0%B8%D1%82%D0%B2%D0%B8%D0%BD%D0%B5%D0%BD%D0%BA%D0%B0%2C+3",
} as const;

export const SOON = "Розділ у розробці";

export const nav = [
  { href: "#occasions", label: "Свята" },
  { href: "#catalog", label: "Каталог" },
  { href: "#prices", label: "Ціни" },
  { href: "#how", label: "Як орендувати" },
  { href: "#terms", label: "Умови" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const hint = "Напишіть назву костюма, зріст дитини і дату свята — перевіримо наявність.";

export const catalogSections = [
  { name: "Карнавал", subs: ["Звірята", "Зима", "Казка", "Сад | Город", "Пори року", "Професії", "Пташки | Комашки | Плазуни"] },
  { name: "Національні", subs: ["Вертеп", "Інтернаціональні", "Українські"] },
  { name: "Сукні", subs: ["Святкові", "Причастя"] },
  { name: "Аксесуари", subs: ["Капелюхи", "Крила", "Маски", "Перуки", "Інше"] },
  { name: "Товари для свята", subs: ["Кульки", "Посуд", "Свічки"] },
] as const;
