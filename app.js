// Step 1: find the elements
const countEl = document.querySelector("#order-count");
const addBtn = document.querySelector("#add-btn");
const serveBtn = document.querySelector("#serve-btn");
const closeBtn = document.querySelector("#close-btn");
const board = document.querySelector("#board");

let count = 0;

console.log(countEl);

// Step 2: a new order (+ Step 4: a busy kitchen)
addBtn.addEventListener("click", function () {
  count = count + 1;
  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});

// Step 3: serve an order (+ Step 4: a busy kitchen)
serveBtn.addEventListener("click", function () {
  if (count > 0) {
    count = count - 1;
  }
  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});

// Step 5: close the kitchen
closeBtn.addEventListener("click", function () {
  board.classList.toggle("closed");
});

// Step 6: today's special
const specialBtn = document.querySelector("#special-btn");
const specialName = document.querySelector("#special-name");
const specialImg = document.querySelector("#special-img");

specialBtn.addEventListener("click", async function () {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/random.php"
  );
  const data = await response.json();
  const meal = data.meals[0];
  specialName.textContent = meal.strMeal;
  specialImg.src = meal.strMealThumb;
});
