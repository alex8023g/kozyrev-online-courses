import { cardsData, tabsData } from './data.js';

console.log('Hello World!');

let selectedTab = 'All';
let textSearch = '';

const coursesGrid = document.querySelector('[data-name="courses-grid"]');

function renderCards(selectedTab, textSearch) {
  coursesGrid.innerHTML = '';
  cardsData
    .filter((item) => (selectedTab === 'All' ? true : item.badge === selectedTab))
    .filter((item) =>
      textSearch === ''
        ? true
        : item.title.toLowerCase().includes(textSearch.toLowerCase())
    )
    .forEach((item, index) => {
      console.log(`${item.instructor.split(' ').join('')}.jpeg`);
      let div = document.createElement('div');
      div.className = 'course-card';
      div.innerHTML = /* html */ `
    <div class="card-image" data-name="image">
      <img
        src="/img/${item.instructor.split(' ').join('')}.jpeg"
        alt="Course instructor"
      />
    </div>
    <div class="card-content" data-name="card-content">
      <div class="badge badge-${item.badge.toLowerCase()}" data-name="badge">
        <p>${item.badge}</p>
      </div>
      <p class="course-title">${item.title}</p>
      <div class="info" data-name="info">
        <p class="price">${item.price}</p>
        <div class="divider-container">
          <div class="divider" data-name="divider">
            <img
              src="/img/divider.png"
              alt=""
            />
          </div>
        </div>
        <p class="instructor">by ${item.instructor}</p>
      </div>
    </div>`;
      coursesGrid.append(div);
    });
}
renderCards(selectedTab, textSearch);

const tabs = document.querySelector('[data-name="tabs"]');
tabsData.forEach((item) => {
  let menuItem = document.createElement('div');
  menuItem.className = `tab ${item.active ? 'active' : ''}`;
  menuItem.innerHTML = /* html */ `
    <div class="tab-inner">
      <p class="tab-label">${item.label}</p>
      <p class="tab-count">${item.count}</p>
    </div>
  `;
  menuItem.onclick = () => {
    const tabs2 = document.querySelectorAll('.tab');
    tabs2.forEach((item) => {
      item.classList.remove('active');
    });
    menuItem.classList.add('active');
    selectedTab = item.label;
    renderCards(selectedTab, textSearch);
  };
  tabs.append(menuItem);
});

const searchInput = document.querySelector('[data-name="search-input"]');
searchInput.oninput = (e) => {
  const textSearch = e.target.value;
  console.log('🚀 ~ textSearch:', textSearch);
  renderCards(selectedTab, textSearch);
};
