let thrivingList = [];
let strugglingList = [];
let currentStatus = "all";

const totalElement = document.getElementById("total");
const thrivingElement = document.getElementById("thrivingCount");
const strugglingElement = document.getElementById("strugglingCount");

const allFilterBtn = document.getElementById("all-filter-btn");
const thrivingFilterBtn = document.getElementById("thriving-filter-btn");
const strugglingFilterBtn = document.getElementById("struggling-filter-btn");

const allCardsSection = document.getElementById("allCards");
const mainContainer = document.querySelector("main");
const filterSection = document.getElementById("filtered-section");

function calclateCount() {
  totalElement.innerText = allCardsSection.children.length;
  thrivingElement.innerText = thrivingList.length;
  strugglingElement.innerText = strugglingList.length;
}
calclateCount();

function toggleStyle(id) {
  allFilterBtn.classList.add("bg-gray-300", "text-black");
  thrivingFilterBtn.classList.add("bg-gray-300", "text-black");
  strugglingFilterBtn.classList.add("bg-gray-300", "text-black");

  allFilterBtn.classList.remove("bg-black", "text-white");
  thrivingFilterBtn.classList.remove("bg-black", "text-white");
  strugglingFilterBtn.classList.remove("bg-black", "text-white");

  const selected = document.getElementById(id);

  currentStatus = id;
  console.log(currentStatus);

  selected.classList.remove("bg-gray-300", "text-black");
  selected.classList.add("bg-black", "text-white");

  if (id == "thriving-filter-btn") {
    allCardsSection.classList.add("hidden");
    filterSection.classList.remove("hidden");
    renderThriving();
  } else if (id == "all-filter-btn") {
    allCardsSection.classList.remove("hidden");
    filterSection.classList.add("hidden");
  } else if (id == "struggling-filter-btn") {
    allCardsSection.classList.add("hidden");
    filterSection.classList.remove("hidden");
    renderStruggling();
  }
}

mainContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("thriving-btn")) {
    const parentNode = e.target.parentNode.parentNode;

    const plantName = parentNode.querySelector(".plantName").innerText;
    const light = parentNode.querySelector(".light").innerText;
    const water = parentNode.querySelector(".water").innerText;
    const status = parentNode.querySelector(".status").innerText;
    const notes = parentNode.querySelector(".notes").innerText;

    parentNode.querySelector(".status").innerText = "Thrive";

    const cardInfo = {
      plantName,
      light,
      water,
      status: "Thrive",
      notes,
    };

    const plantExist = thrivingList.find(
      (item) => item.plantName === cardInfo.plantName,
    );
    if (!plantExist) {
      thrivingList.push(cardInfo);
      // console.log(thrivingList)
    }
     strugglingList = strugglingList.filter(
      (item) => item.plantName != cardInfo.plantName,
    );

    if (currentStatus == "struggling-filter-btn") {
      renderStruggling();
    }

    calclateCount();
  } else if (e.target.classList.contains("struggling-btn")) {
    const parentNode = e.target.parentNode.parentNode;

    const plantName = parentNode.querySelector(".plantName").innerText;
    const light = parentNode.querySelector(".light").innerText;
    const water = parentNode.querySelector(".water").innerText;
    const status = parentNode.querySelector(".status").innerText;
    const notes = parentNode.querySelector(".notes").innerText;

    parentNode.querySelector(".status").innerText = "Struggle";

    const cardInfo = {
      plantName,
      light,
      water,
      status: "Struggle",
      notes,
    };
    const plantExist = strugglingList.find(
      (item) => item.plantName === cardInfo.plantName,
    );
    if (!plantExist) {
      strugglingList.push(cardInfo);
    }
    thrivingList = thrivingList.filter(
      (item) => item.plantName != cardInfo.plantName,
    );
    if (currentStatus == "thriving-filter-btn") {
      renderThriving();
    }
  }
  calclateCount();
});

function renderThriving() {
  filterSection.innerHTML = "";

  for (let thrive of thrivingList) {
    // console.log(thrive)
    const div = document.createElement("div");
    div.className =
      "card flex justify-between p-8 border border-gray-200 shadow-xl";
    div.innerHTML = `
          <div class="space-y-6">
         
            <div>
              <p class="plantName text-4xl">${thrive.plantName}</p>
              <p class="latinName">Latin Name</p>
            </div>

           
            <div class="flex gap-2">
              <p class="light bg-gray-200 px-5">${thrive.light}</p>
              <p class="water bg-gray-200 px-5">weekly</p>
            </div>
          
            <p class="status">${thrive.status}</p>
            <p class="notes">${thrive.notes}</p>

            <div class="flex gap-5">
              <button class="thriving-btn bg-green-200 px-4 py-2">
                Thrive
              </button>
              <button class="struggling-btn bg-red-200 px-4 py-2">
                Struggle
              </button>
            </div>
          </div>
          <div>
            <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
          </div>
        `;
    filterSection.appendChild(div);
  }
}

function renderStruggling() {
  filterSection.innerHTML = "";
  for (let struggle of strugglingList) {
    let div = document.createElement("div");
    div.className =
      "card flex justify-between p-8 border border-gray-200 shadow-xl";
    div.innerHTML = `
         <div class="space-y-6">
                    <!-- part 1 -->
                    <div>
                        <p class="plantName text-4xl">${struggle.plantName}</p>
                        <p class="latinName">Latin Name</p>
                    </div>

                    <!-- part 2 -->
                    <div class="flex gap-2">
                        <p class="light bg-gray-200 px-5">Bright Indicate</p>
                        <p class="water bg-gray-200 px-5">weekly</p>
                    </div>
                    <!-- part 3 -->
                     <p class="status">${struggle.status}</p>
                     <p class="notes">New leaf unfurling by the east window.</p>

                     <div class="flex gap-5">
                        <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                        <button class="struggling-btn bg-red-200 px-4 py-2">Struggle</button>
                     </div>
                </div>

                <!-- main part 2 -->
                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
                </div>
        `;
    filterSection.appendChild(div);
  }
}
