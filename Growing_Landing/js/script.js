const developer = {
  name: "Искендер",
  position: "Frontend Developer",
  age: 18,
  projectCount: 3,
  monthsLearning: 6,
  isAvailable: true,

  contacts: {
    email: "student@example.com",
    phone: "+996700123456",
    city: "Бишкек",
  },

  // Задание 2: все навыки хранятся в одном массиве
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
};
console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

console.log(typeof developer.name);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);

const rrr = "name";

developer[rrr] = "Искен";

console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);

console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

console.log("Прежняя профессия:", developer.position);
developer.position = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log(
  developer.position,
  developer.projectCount,
  developer.monthsLearning,
);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status);
console.log(developer.contacts.telegram);

console.log(rrr in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);
console.log("telegram" in developer.contacts);
console.log(developer.middleName === undefined);
console.log(developer.contacts.telegram === null);

developer.tempNote = "временная заметка";
delete developer.tempNote;
console.log("tempNote" in developer);
console.log(developer.tempNote);

document.querySelector("#developer-name").textContent =
  "Привет! Я " + developer.name + " 👋";

document.querySelector("#developer-position").textContent = developer.position;

document.querySelector("#developer-city").textContent =
  "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent =
  "Email: " + developer.contacts.email;

document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent =
  developer.monthsLearning;

const availability = document.querySelector("#developer-availability");
if (developer.isAvailable === true) {
  availability.textContent = "Открыт к новым проектам";
} else {
  availability.textContent = "Сейчас не принимаю проекты";
}

//Лабораторная работа №9

// Задание 1. Анализ проекта
// Через JS уже выводятся: имя (#developer-name), должность (#developer-position),
// город, email, статистика проектов и месяцев, статус доступности.
// Пока статичны (написаны в HTML): блок услуг #services-list и навыки в блоке "Обо мне".
// Объект developer объявлен через const, но свойства ему добавлять можно:
// const запрещает только заменить сам объект целиком.

// Задание 2. Массив developer.skills лежит внутри объекта developer (см. выше)
console.log(developer.skills);

// Задание 3. Индексы массива
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

// Задание 4. Изменяем элемент
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill, "Стало:", developer.skills[2]);
developer.skills[2] = oldSkill; // возвращаю JavaScript для следующих заданий

// Задание 5. length и вывод на страницу
document.querySelector("#skills-count").textContent = developer.skills.length;
document.querySelector("#stat-skills").textContent = developer.skills.length;

// Задание 6. push() добавляет элемент в конец и возвращает новую длину
const newLength = developer.skills.push("React");
console.log("push вернул:", newLength);
console.log("Добавлен навык:", developer.skills[developer.skills.length - 1]);
console.log("Длина массива:", developer.skills.length);

// Задание 7. pop() удаляет последний элемент и возвращает его
const removedSkill = developer.skills.pop();
console.log("Удалён навык:", removedSkill);
document.querySelector("#skills-count").textContent = developer.skills.length;
console.log("Длина массива:", developer.skills.length);

// Задание 8. Цикл for
for (let i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
}

// Задание 9. while и for...of
let counter = 0;
while (counter < developer.skills.length) {
  console.log("while:", developer.skills[counter]);
  counter++;
}

for (const skill of developer.skills) {
  console.log("for...of:", skill);
}

// Задание 10. Вывод навыков на страницу
const skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
  const badge = document.createElement("span");
  badge.classList.add("skill-badge");
  badge.textContent = developer.skills[i];
  skillsList.appendChild(badge);
}

// Задание 11. Массив developer.services
developer.services = [
  {
    icon: "◈",
    title: "Лендинги",
    description: "Современные одностраничные сайты с понятной структурой.",
  },
  {
    icon: "▦",
    title: "Адаптивная вёрстка",
    description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
  },
  {
    icon: "⌘",
    title: "Интерактивность",
    description: "Кнопки, формы и динамические элементы — скоро на JavaScript.",
  },
];
console.log(developer.services[0].title);
console.log(developer.services.length);

// Задание 14. Четвёртая услуга добавляется push() ДО цикла, иначе карточка не появится
developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений.",
});
console.log("Услуг:", developer.services.length);

// Задание 12 выполнено в index.html: из #services-list удалены три статичные карточки.
// Задание 13. Создаём карточки циклом
const servicesList = document.querySelector("#services-list");
for (let i = 0; i < developer.services.length; i++) {
  const service = developer.services[i];

  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(i + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);
  servicesList.appendChild(card);
}

// Задание 15. Связь для защиты:
// developer -> services (массив объектов) -> for (перебор) -> createElement (создать элемент)
// -> appendChild (вставить на страницу). DOM строится один раз при загрузке,
// поэтому после изменения массива страницу нужно перезагрузить.

// Лабораторная работа 10

// Задание 1. Функция вывода текста
function greeting() {
  console.log("Привет, Growing landing");
}
greeting();
greeting();

// Задание 2. Функция с переменной
function greetingWithVariable(name) {
  const text = "Привет, " + name;
  console.log(text);
}

greetingWithVariable("Искендер");
greetingWithVariable("Frontend Developer");

//Задание 3. Функция с сalculatetotal
function calculateTotal(price, quantity) {
  const total = price * quantity;
  return total;
}

const total1 = calculateTotal(100, 5);
console.log("Общая сумма:", total1);

// Задание 4. Функция calculateDiscount
function calculateDiscount(price, percentage) {
  const discount = price * (percentage / 100);
  const total = price - discount;
  return total;
}

const discountedPrice = calculateDiscount(1000, 15);
console.log("Цена со скидкой:", discountedPrice);

// Задание 5. Сравнение consol.log и return
function printnumber(num) {
  console.log("Вывод числа:", num);
  return num;
}

const result = printnumber(42);
console.log("Результат функции:", result);

// Задание 6. Область видимости
function getdeveloperInfo() {
  const info = "Имя: " + developer.name;
  return info;
}

console.log(getdeveloperInfo());

// Задание 7. GetprojectCount
function getProjectCount() {
  return developer.projectCount;
}

console.log("Количество проектов:", getProjectCount());

// Задание 8.Arrow function
const getExpirience = () => developer.monthsLearning;
console.log("Опыт разработчика:", getExpirience());

// Задание 9. Разные способы объявления функций
function first() {
  return "JavaScript";
}

const second = function () {
  return "JavaScript";
};

const third = () => "JavaScript";

console.log(first());
console.log(second());
console.log(third());

// Задание 10. передать массив как аргумент
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log("Навык:", skills[i]);
  }
}
showSkills(developer.skills);

// Задание 11. createSkillTag(skill): один HTML-элемент
function createSkillTag(skill) {
  const tag = document.createElement("span");
  tag.classList.add("skill-badge");
  tag.textContent = skill;
  return tag;
}

// Задание 12. Выводит все навыки на страницу
function renderSkills(skills) {
  const list = document.querySelector("#skills-list");
  list.replaceChildren(); // очищаем контейнер, чтобы не было дублей
  for (let i = 0; i < skills.length; i++) {
    list.appendChild(createSkillTag(skills[i]));
  }
}

// Задание 13. Создаёт и возвращает одну карточку услуги
function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);
  return card;
}

// Задание 14. Выводит все карточки услуг на страницу
function renderServices(services) {
  const list = document.querySelector("#services-list");
  list.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    list.appendChild(createServiceCard(services[i], i));
  }
}

// Задание 15. Проверка проекта
renderSkills(developer.skills);
renderServices(developer.services);

const oldTitle = developer.services[0].title;
developer.services[0].title = "Лендинги под ключ";
renderServices(developer.services);
console.log(
  "Карточек после повторного вызова:",
  document.querySelectorAll("#services-list .service-card").length,
);
developer.services[0].title = oldTitle;
renderServices(developer.services);
console.log(
  "Карточек после возврата названия:",
  document.querySelectorAll("#services-list .service-card").length,
);

// ===== Лабораторная работа 11. События и интерактивность =====

// Задания 2-5. Переключатель темы
const themeBtn = document.querySelector("#theme-toggle");
console.log(themeBtn); // задание 2: элемент найден, не null

themeBtn.addEventListener("click", (event) => {
  console.log(event.type, event.target); // задание 3: click и сама кнопка

  document.body.classList.toggle("dark"); // задание 4

  // задание 5: иконка и aria-атрибуты зависят от текущего состояния
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀";
    themeBtn.setAttribute("aria-label", "Включить светлую тему");
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    themeBtn.textContent = "☾";
    themeBtn.setAttribute("aria-label", "Включить тёмную тему");
    themeBtn.setAttribute("aria-pressed", "false");
  }
});

// Задания 6-10. FAQ-аккордеон
const questions = document.querySelectorAll(".faq-question");
console.log("Вопросов FAQ:", questions.length); // задание 6: 3

// задание 10: закрывает один пункт (убирает active, ставит +, aria-expanded="false")
function closeFaqItem(item) {
  item.classList.remove("active");
  const button = item.querySelector(".faq-question");
  button.setAttribute("aria-expanded", "false");
  button.querySelector("span").textContent = "＋";
}

for (const button of questions) {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item"); // задание 8
    const wasOpen = item.classList.contains("active");

    // задание 9: сначала закрываем все пункты
    for (const other of document.querySelectorAll(".faq-item")) {
      closeFaqItem(other);
    }

    // повторный клик по открытому пункту только закрывает его
    if (!wasOpen) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("span").textContent = "−";
    }
  });
}

// Задание 11. Массив отзывов (учебные, вымышленные)
const reviews = [
  {
    text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
    author: "Алина М.",
    rating: 5,
  },
  {
    text: "Код написан понятно, а карточки и FAQ работают без ошибок.",
    author: "Бекзат К.",
    rating: 4,
  },
  {
    text: "Простой и чистый дизайн, удобно переключать тему.",
    author: "Данияр С.",
    rating: 5,
  },
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

// Задание 12. Показывает отзыв reviews[currentIndex]
function renderSlide() {
  const review = reviews[currentIndex];
  document.querySelector("#review-text").textContent = "«" + review.text + "»";
  document.querySelector("#review-author").textContent = review.author;
  document.querySelector("#review-avatar").textContent = review.author.slice(
    0,
    1,
  );
  const stars = document.querySelector("#review-stars");
  stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  stars.setAttribute("aria-label", "Рейтинг: " + review.rating + " из 5");
  document.querySelector("#review-counter").textContent =
    String(currentIndex + 1).padStart(2, "0") +
    " / " +
    String(reviews.length).padStart(2, "0");
}

// Задание 13. Вперёд по кругу: 0 → 1 → 2 → 0
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// Задание 14. Назад по кругу: 0 → 2 → 1 → 0
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// Задание 15. Подключаем кнопки и показываем первый отзыв
document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);
renderSlide();

//           Лабораторная работа 12

// Задание 1. Массив проектов (12 объектов, учебные, вымышленные)
const projects = [
  {
    id: 1,
    title: "Creative Studio",
    description: "Лендинг для студии дизайна с крупным заголовком и портфолио.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 5,
    year: 2025,
    image: "images/project-01.svg",
  },
  {
    id: 2,
    title: "Digital Space",
    description: "Одностраничный сайт цифрового агентства с формой связи.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/project-02.svg",
  },
  {
    id: 3,
    title: "Coffee Time",
    description: "Простой лендинг кофейни с меню и адресом.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image: "images/project-03.svg",
  },
  {
    id: 4,
    title: "Fitness Start",
    description: "Лендинг фитнес-клуба с расписанием и тарифами.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2026,
    image: "images/project-04.svg",
  },
  {
    id: 5,
    title: "Book Corner",
    description: "Магазин книг с каталогом и карточками товаров.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/project-05.svg",
  },
  {
    id: 6,
    title: "Sneaker Shop",
    description: "Магазин кроссовок с корзиной и выбором размера.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2025,
    image: "images/project-06.svg",
  },
  {
    id: 7,
    title: "Flower Market",
    description: "Витрина цветочного магазина с адаптивной сеткой.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image: "images/project-07.svg",
  },
  {
    id: 8,
    title: "Tech Store",
    description: "Магазин техники с категориями и рейтингом товаров.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2026,
    image: "images/project-08.svg",
  },
  {
    id: 9,
    title: "Task Manager",
    description: "Приложение для списка задач с отметкой выполнения.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2025,
    image: "images/project-09.svg",
  },
  {
    id: 10,
    title: "Weather Now",
    description: "Приложение погоды с прогнозом на несколько дней.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/project-10.svg",
  },
  {
    id: 11,
    title: "Habit Tracker",
    description: "Трекер привычек с календарём выполнения.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 3,
    year: 2026,
    image: "images/project-11.svg",
  },
  {
    id: 12,
    title: "Budget Planner",
    description: "Планировщик бюджета с расчётом остатка.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 4,
    year: 2023,
    image: "images/project-12.svg",
  },
];

// task 4 map() - метод массива, который создаёт новый массив, вызывая функцию для каждого элемента исходного массива.
//  В данном случае мы используем его для получения массива названий проектов.
const projectTitles = projects.map((project) => project.title);
console.log(projectTitles);

// task 5 find() - метод массива, который возвращает первый элемент, удовлетворяющий условию в переданной функции.
const foundProject = projects.find((project) => project.id === 3);
console.log(foundProject);
const missingProject = projects.find((project) => project.id === 99);
console.log(missingProject); // undefined, так как проекта с id 99 нет (missingProject.title дало бы ошибку)

// task 6 some() - метод массива, который проверяет, удовлетворяет ли хотя бы один элемент условию в переданной функции.
// includes() - метод массива, который проверяет, есть ли в массиве указанное значение.
console.log(projects.some((project) => project.technologies.includes("React"))); // true, React есть у нескольких проектов
console.log(projects.some((project) => project.technologies.includes("Vue"))); // false, Vue нет ни в одном проекте

// Задание 15. Единое состояние (limit из задания 13 лежит здесь же)
const state = {
  category: "all",
  technology: "all",
  sortBy: "default",
  limit: 4,
};

// Элементы страницы, с которыми работают функции ниже
const projectsList = document.querySelector("#projects-list");
const countText = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");

// task 7 create cards

// Задание 7. Создаёт и возвращает одну карточку
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const image = document.createElement("img");
  image.classList.add("project-image");
  image.src = project.image;
  image.alt = "Проект " + project.title;

  const body = document.createElement("div");
  body.classList.add("project-body");

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const tags = document.createElement("div");
  tags.classList.add("project-tags");
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("project-tag");
    tag.textContent = tech;
    tags.appendChild(tag);
  });

  const info = document.createElement("div");
  info.classList.add("project-info");

  const rating = document.createElement("span");
  rating.classList.add("project-rating");
  rating.textContent =
    "★".repeat(project.rating) + "☆".repeat(5 - project.rating);

  const year = document.createElement("span");
  year.textContent = project.year;

  info.appendChild(rating);
  info.appendChild(year);

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(tags);
  body.appendChild(info);

  card.appendChild(image);
  card.appendChild(body);
  return card;
}

// task 8 limit - это количество карточек, которые мы хотим отобразить на странице.
//  Мы используем метод slice() для получения подмассива проектов, начиная с индекса 0 и заканчивая индексом limit (не включая его).
//  Затем мы создаём карточки для каждого проекта в этом подмассиве и добавляем их в контейнер на странице.

function renderProjects(list, limit = 4) {
  projectsList.textContent = ""; // очищаем контейнер, чтобы не было дублей
  list.slice(0, limit).forEach((project) => {
    projectsList.appendChild(createProjectCard(project));
  });
}

// task 9 filterProjects(list, category) - функция фильтрует массив проектов по категории.
// Если категория "all", возвращается весь список проектов. В противном случае возвращается новый массив, содержащий только проекты с указанной категорией.
function filterProjects(list, category = "all") {
  if (category === "all") {
    return list;
  }
  return list.filter((project) => project.category === category);
}

// Задание 10. Фильтр по технологии
function filterByTechnology(list, technology = "all") {
  if (technology === "all") {
    return list;
  }
  return list.filter((project) => project.technologies.includes(technology));
}

// Задание 11. Сортировка (сначала копия, исходный массив не меняется)
function sortProjects(list, sortBy = "default") {
  const sorted = [...list];
  if (sortBy === "title-asc") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "title-desc") {
    sorted.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortBy === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "year") {
    sorted.sort((a, b) => b.year - a.year);
  }
  return sorted;
}

// Задание 12. Счётчик: найдено из общего числа и сколько показано
function updateCounter(count) {
  const shown = Math.min(count, state.limit);
  countText.textContent =
    "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
}

// Задание 14. Empty State и кнопка «Показать ещё»
function updateEmptyState(list) {
  emptyState.classList.toggle("hidden", list.length > 0);
  showMoreButton.classList.toggle("hidden", state.limit >= list.length);
}

// Задание 15. Единое обновление: каждый этап получает результат предыдущего
function updateProjects() {
  const byCategory = filterProjects(projects, state.category);
  const byTechnology = filterByTechnology(byCategory, state.technology);
  const sorted = sortProjects(byTechnology, state.sortBy);
  renderProjects(sorted, state.limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// Задание 13. «Показать ещё»: лимит +4
function showMore() {
  state.limit = state.limit + 4;
  updateProjects();
}

// События. Любое изменение фильтров или сортировки сбрасывает лимит до 4
const categoryButtons = document.querySelectorAll(".category");
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.category = button.dataset.category;
    state.limit = 4;
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  state.technology = techSelect.value;
  state.limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  state.sortBy = sortSelect.value;
  state.limit = 4;
  updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// Начальный вызов после подключения событий
updateProjects();
