const projects = [
  {
    name: "Crude Oil Project",
    url: "https://github.com/Geethika2123/Crude_oil_project",
    img: "assets/crude_oil.png",
    desc: "Analysis and prediction of crude oil trends using ML models."
  },
  {
    name: "No Churn Project",
    url: "https://github.com/Geethika2123/No_Churn_Project",
    img: "assets/no_churn.png",
    desc: "Machine Learning project predicting customer churn."
  },
  {
    name: "Traffic Signs Classification",
    url: "https://github.com/Geethika2123/Traffic_Signs_classifications",
    img: "assets/traffic_signs.PNG",
    desc: "Deep Learning model to classify traffic signs accurately."
  }
];

const container = document.getElementById("projects-container");

projects.forEach(project => {
  const card = document.createElement("div");
  card.className = "project-card";

  card.innerHTML = `
    <img src="${project.img}" alt="${project.name}">
    <h3>${project.name}</h3>
    <p>${project.desc}</p>
    <a href="${project.url}" target="_blank">View on GitHub</a>
  `;

  container.appendChild(card);
});
