// Create Elements
let headingElementDiv = document.createElement("div");
let headingElementContainer = document.createElement("div");
let headingElementH1 = document.createElement("h3");
let headingElementNav = document.createElement("div");

// Text
headingElementH1.textContent = "Elzero";

// Function to create nav items
function createNavItem(text) {
  let span = document.createElement("span");
  span.textContent = text;
  return span;
}

// Append nav items
headingElementNav.appendChild(createNavItem("Home"));
headingElementNav.appendChild(createNavItem("About"));
headingElementNav.appendChild(createNavItem("Services"));
headingElementNav.appendChild(createNavItem("Contact"));

// Build structure
document.body.appendChild(headingElementDiv);
headingElementDiv.appendChild(headingElementContainer);
headingElementContainer.appendChild(headingElementH1);
headingElementContainer.appendChild(headingElementNav);

// Classes
headingElementDiv.className = "headingContainer";
headingElementContainer.className = "headingContent";
headingElementH1.className = "headingLogo";
headingElementNav.className = "headingNav";

// Styles
headingElementDiv.style.cssText = `

  padding:15px 40px;
`;

headingElementContainer.style.cssText = `
  display:flex;
  align-items:center;
  justify-content:space-between;
`;

headingElementH1.style.cssText = `
  color:#0E8388;
  font-size:26px;
  margin:0;
`;

headingElementNav.style.cssText = `
  display:flex;
  gap:25px;
  color:#EEEEEE;
  font-size:16px;
`;

headingElementNav.querySelectorAll("span").forEach(item => {
  item.style.cursor = "pointer";
  item.onmouseenter = () => item.style.color = "#0E8388";
  item.onmouseleave = () => item.style.color = "#EEEEEE";
});

let bodyElementDiv = document.createElement("div");
let bodyElementContainer = document.createElement("div");

document.body.appendChild(bodyElementDiv);
bodyElementDiv.appendChild(bodyElementContainer);

bodyElementDiv.className = "bodyContainer";
bodyElementContainer.className = "bodyContent";

// Create products
for (let index = 1; index <= 15; index++) {
  let productCard = document.createElement("div");
  let bodyElementH3 = document.createElement("h3");
  let bodyElementText = document.createElement("p");

  bodyElementH3.textContent = index;
  bodyElementText.textContent = "Product";

  productCard.appendChild(bodyElementH3);
  productCard.appendChild(bodyElementText);
  bodyElementContainer.appendChild(productCard);

  // Card styles
  productCard.style.cssText = `
    background-color:#2C3333;
    padding:20px;
    text-align:center;
    border-radius:8px;
  `;

  bodyElementH3.style.cssText = `
    color:#0E8388;
    font-size:22px;
    margin:0 0 10px;
  `;

  bodyElementText.style.cssText = `
    color:#EEEEEE;
    font-size:16px;
    margin:0;
  `;
}

// Body styles
bodyElementDiv.style.cssText = `
  padding:20px 40px;
`;

bodyElementContainer.style.cssText = `
  display:grid;
  grid-template-columns:repeat(auto-fill, minmax(200px, 1fr));
  gap:20px;
`;
 
let footerElementDiv = document.createElement("div");
footerElementDiv.textContent="Copyright 2023";

document.body.appendChild(footerElementDiv);
footerElementDiv.style.cssText = `
  padding:20px 40px;
  background-color:#0E8388;
  color:#EEEEEE;
  text-align:center;
  text-size:24px;
`;