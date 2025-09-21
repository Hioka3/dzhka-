const diseases = [
  {
    id: "1",
    name: "Гангрена",
    category: "bacterial",
    severity: 5,
    img: "img/Гангрена.jpg",
    short: "Отмирание тканей с гнилостным запахом.",
    description: "Кожа чернеет и отслаивается, мясо буквально гниёт. Запах — как от разлагающегося трупа. Лечение почти всегда требует ампутации.",
    symptoms: ["Чёрная кожа", "Гнойные пузыри", "Трупный запах"],
    prevention: ["Своевременная обработка ран", "Антибиотики", "Хирургия"]
  },
  {
    id: "2",
    name: "Лепра (проказа)",
    category: "bacterial",
    severity: 4,
    img: "img/Лепра (проказа).jpg",
    short: "Разъедает кожу и уродует тело.",
    description: "Лицо покрывается узлами и язвами, исчезает чувствительность, конечности деформируются. Человек превращается в живой кошмар.",
    symptoms: ["Язвы", "Потеря кожи", "Деформации"],
    prevention: ["Антибиотики", "Изоляция"]
  },
  {
    id: "3",
    name: "Эбола",
    category: "viral",
    severity: 5,
    img: "img/Эбола.jpg",
    short: "Кровавая лихорадка, сосуды разрываются.",
    description: "Жертва истекает кровью из глаз, носа, рта. Тело покрывается пятнами и раздувается. Смертность ужасающе высока.",
    symptoms: ["Кровотечения", "Рвота кровью", "Гематомы"],
    prevention: ["Карантин", "Полная защита персонала"]
  },
  {
    id: "4",
    name: "Чёрная оспа",
    category: "viral",
    severity: 5,
    img: "img/Чёрная оспа.jfif",
    short: "Покрывает тело гнойными волдырями.",
    description: "Лицо и тело покрываются тысячами гнойных язв, которые лопаются и оставляют глубокие шрамы. Жуткое зрелище.",
    symptoms: ["Гнойные пузырьки", "Лихорадка", "Обезображивание"],
    prevention: ["Вакцинация"]
  },
  {
    id: "5",
    name: "Чума",
    category: "bacterial",
    severity: 5,
    img: "img/Чума.jpg",
    short: "Бубоны, кровь, смерть.",
    description: "Лимфоузлы превращаются в огромные чёрные шишки, тело покрывается пятнами и нарывами. Смерть наступает быстро и мучительно.",
    symptoms: ["Бубоны", "Гной", "Кровотечения"],
    prevention: ["Карантин", "Антибиотики"]
  },
  {
    id: "6",
    name: "Нома (водяной рак лица)",
    category: "bacterial",
    severity: 5,
    img: "img/Нома (водяной рак лица).jpg",
    short: "Разъедает лицо до костей.",
    description: "Начинается с язвы во рту, затем гниль разъедает щеки и нос. Лицо превращается в ужасную дыру с торчащими зубами и костями.",
    symptoms: ["Гниль лица", "Жуткий запах", "Обнажённые кости"],
    prevention: ["Гигиена", "Антибиотики"]
  },
  {
    id: "7",
    name: "Филяриоз (слоновья болезнь)",
    category: "parasitic",
    severity: 3,
    img: "img/Филяриоз (слоновья болезнь).jpg",
    short: "Ноги и гениталии раздуваются до чудовищных размеров.",
    description: "Паразиты забивают лимфатические сосуды, тело раздувается до неестественных размеров. Человек становится похож на чудовище.",
    symptoms: ["Огромные опухоли", "Деформации", "Отёки"],
    prevention: ["Сетки от комаров", "Противопаразитарные препараты"]
  },
  {
    id: "8",
    name: "Куру",
    category: "viral",
    severity: 4,
    img: "img/Куру.jpg",
    short: "«Смеющаяся смерть» каннибалов.",
    description: "Мозг разрушается, жертва теряет контроль над телом, судорожно смеётся и умирает в мучениях.",
    symptoms: ["Непроизвольный смех", "Судороги", "Слабоумие"],
    prevention: ["Не употреблять мозг людей (!)", "Санитария"]
  },
  {
    id: "9",
    name: "Японский мозговой энцефалит",
    category: "viral",
    severity: 4,
    img: "img/Японский мозговой энцефалит.jpg",
    short: "Мозг вспыхивает воспалением.",
    description: "Температура, ужасные судороги, мозг опухает. Человек превращается в овощ за несколько дней.",
    symptoms: ["Высокая температура", "Судороги", "Кома"],
    prevention: ["Вакцинация", "Защита от комаров"]
  },
  {
    id: "10",

name: "Амёбное поедание мозга",
    category: "parasitic",
    severity: 5,
    img: "img/Амёбное поедание мозга.jfif",
    short: "Амёба поедает мозг изнутри.",
    description: "Через нос проникает амёба, добирается до мозга и начинает жрать его. Смерть — мучительная и почти неизбежная.",
    symptoms: ["Головная боль", "Судороги", "Галлюцинации"],
    prevention: ["Чистая вода", "Не купаться в грязных водоёмах"]
  },
  {
    id: "11",
    name: "Газовая гангрена",
    category: "bacterial",
    severity: 5,
    img: "img/Газовая гангрена.jpg",
    short: "Ткани пузырятся и лопаются от газов.",
    description: "Бактерии выделяют газ, ткани раздуваются и трещат, тело покрывается пузырями и запах становится невыносимым.",
    symptoms: ["Пузырящиеся раны", "Жуткая вонь", "Некроз"],
    prevention: ["Хирургическая обработка", "Антибиотики"]
  },
  {
    id: "12",
    name: "Сифилис",
    category: "bacterial",
    severity: 4,
    img: "img/Сифилис.jpg",
    short: "Разрушает тело и мозг.",
    description: "Язвы, деформация костей, психозы и полный распад организма на последней стадии.",
    symptoms: ["Язвы", "Безумие", "Разрушение костей"],
    prevention: ["Антибиотики"]
  },
  {
    id: "13",
    name: "Столбняк",
    category: "bacterial",
    severity: 4,
    img: "img/Столбняк.png",
    short: "Смертельные судороги.",
    description: "Тело сводит жуткими спазмами, челюсти сводятся, человек задыхается от собственных судорог.",
    symptoms: ["Судороги", "Спазм челюсти", "Остановка дыхания"],
    prevention: ["Вакцинация", "Обработка ран"]
  },
  {
    id: "14",
    name: "Бешенство",
    category: "viral",
    severity: 5,
    img: "img/Бешенство.jpg",
    short: "Водобоязнь и смерть в агонии.",
    description: "Заражённый боится воды, судорожно корчится, впадает в бешенство и умирает в мучениях.",
    symptoms: ["Судороги", "Агрессия", "Паралич"],
    prevention: ["Вакцинация", "Избегать укусов"]
  },
  {
    id: "15",
    name: "Язва Бурули",
    category: "bacterial",
    severity: 3,
    img: "img/Язва Бурули.png",
    short: "Гниющие язвы на коже.",
    description: "Кожа покрывается огромными язвами, которые разъедают мышцы до костей.",
    symptoms: ["Глубокие язвы", "Гниение тканей"],
    prevention: ["Ранняя диагностика", "Антибиотики"]
  },
  {
    id: "16",
    name: "Антракс (сибирская язва)",
    category: "bacterial",
    severity: 4,
    img: "img/Антракс (сибирская язва).png",
    short: "Чёрные нарывы и смерть.",
    description: "На коже появляются угольно-чёрные язвы, лёгочная форма убивает за пару дней.",
    symptoms: ["Чёрные нарывы", "Лихорадка", "Смерть"],
    prevention: ["Вакцинация животных", "Изоляция"]
  },
  {
    id: "17",
    name: "Чума обезьян",
    category: "viral",
    severity: 3,
    img: "img/Чума обезьян.jpg",
    short: "Прыщи и гнойные пузырьки по всему телу.",
    description: "Лицо и тело покрываются язвами и пузырями, похожими на чёрную оспу, сопровождается сильной болью.",
    symptoms: ["Сыпь", "Болезненные пузыри", "Лихорадка"],
    prevention: ["Вакцинация", "Гигиена"]
  }
];

const cardsEl = document.getElementById('cards');
const searchEl = document.getElementById('search');
const filterEl = document.getElementById('filter');
const sortEl = document.getElementById('sort');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalCategory = document.getElementById('modalCategory');
const modalSymptoms = document.getElementById('modalSymptoms');
const modalPrevention = document.getElementById('modalPrevention');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');

function render(list){
  cardsEl.innerHTML = '';
  if(list.length === 0){
    cardsEl.

innerHTML = '<p class="muted" style="grid-column:1/-1">Ничего не найдено.</p>';
    return;
  }
  list.forEach(d => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${d.img}" alt="">
      <h3>${escapeHtml(d.name)}</h3>
      <span class="badge ${d.category}">${categoryLabel(d.category)}</span>
      <p class="muted">${escapeHtml(d.short)}</p>
      <div class="meta">
        <small class="muted">Тяжесть: ${d.severity}/5</small>
        <button class="btn" data-id="${d.id}">Подробнее</button>
      </div>
      <div class="severity-bar">
        <div class="severity-marker" style="left:${(d.severity/5)*100}%"></div>
      </div>
    `;
    cardsEl.appendChild(card);
  });
  cardsEl.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('click', e => openModal(e.currentTarget.dataset.id));
  });
}

function categoryLabel(cat){
  switch(cat){
    case 'bacterial': return 'Бактериальная';
    case 'viral': return 'Вирусная';
    case 'parasitic': return 'Паразитарная';
    case 'fungal': return 'Грибковая';
    default: return 'Разное';
  }
}

function escapeHtml(text){
  return String(text).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);
}

function openModal(id){
  const d = diseases.find(x=>x.id===id);
  if(!d) return;
  modalTitle.textContent = d.name;
  modalCategory.textContent = categoryLabel(d.category);
  modalDesc.textContent = d.description;
  modalImg.src = d.img;
  modalSymptoms.innerHTML = d.symptoms.map(s=>`<li>${escapeHtml(s)}</li>`).join('');
  modalPrevention.innerHTML = d.prevention.map(p=>`<li>${escapeHtml(p)}</li>`).join('');
  modal.setAttribute('aria-hidden','false');
}

function closeModal(){
  modal.setAttribute('aria-hidden','true');
}

searchEl.addEventListener('input', update);
filterEl.addEventListener('change', update);
sortEl.addEventListener('change', update);
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target===modal) closeModal(); });

function update(){
  const term = searchEl.value.toLowerCase();
  const cat = filterEl.value;
  let list = diseases.filter(d =>
    (cat==="all" || d.category===cat) &&
    d.name.toLowerCase().includes(term)
  );
  if(sortEl.value==="name"){
    list.sort((a,b)=>a.name.localeCompare(b.name));
  } else if(sortEl.value==="severity"){
    list.sort((a,b)=>b.severity-a.severity);
  }
  render(list);
}

update();