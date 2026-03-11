document.addEventListener("DOMContentLoaded", loadPortfolio);

let portfolio = {
    title: "Haji",
    summary: "BSIT-4B",
    profile_image: "resources/images/1.gif",

    owner: {
        name: "Abdurahman Aldam Haji",
        mobile: "09555928325",
        email: "abdurahmanhaji06@gmail.com"
    },

    skills: [
        { skill_name: "JavaScript", proficiency: 40 },
        { skill_name: "HTML", proficiency: 60 },
        { skill_name: "PHP", proficiency: 78 },
        { skill_name: "Python", proficiency: 60 }
    ],

    experience: [
        {
            job_title: "Clerk and Maintenance",
            company_name: "ASSAACafe",
            start: "2017",
            end: "2021",
            description: "Handled clerical tasks and performed general maintenance duties."
        },
        {
            job_title: "Stockroom Assistant",
            company_name: "WMSU College of Science and Mathematics",
            start: "2023",
            end: "2024",
            description: "Managed stockroom supplies and prepared laboratory apparatus and chemicals for laboratory activities."
        }
    ],

    education: [
        {
            degree: "Bachelor of Science in Information Technology (BSIT)",
            school: "Western Mindanao State University",
            start: "2022",
            end: "2026",
            description: "Focused on software development, programming, and information systems."
        },
        {
            degree: "Senior High School",
            school: "Baliwasan Senior High School Stand-Alone",
            start: "2020",
            end: "2022",
            description: "Completed Senior High School education."
        },
        {
            degree: "Junior High School",
            school: "Sarang Bangun Learning Center and High School",
            start: "2016",
            end: "2020",
            description: "Completed Junior High School education."
        }
    ],
    projects: [
        {
            name: "ToothHack – Dental Detection System",
            url: "https://github.com/Kochasoro/TootHack",
            description: "Capstone project focused on dental detection using machine learning and image processing for identifying dental conditions from dental images."
        }
    ]
};

function loadPortfolio() {

    const container = document.getElementById("portfoliosTableBody");

    const item = document.createElement("div");
    item.className = "portfolio-item";
    item.draggable = true;

    item.innerHTML = `
        <img src="${portfolio.profile_image}">
        <a href="#">${portfolio.title}</a>
        <div>${portfolio.summary}</div>
    `;

    item.onclick = viewPortfolioDetails;

    container.appendChild(item);

    enableDrag(item, container);
}

function viewPortfolioDetails() {

    const popup = document.getElementById("portfolioDetailsPopup");

    document.getElementById("detailTitle").innerText = portfolio.title;
    document.getElementById("popupProfileImage").src = portfolio.profile_image;
    document.getElementById("popupName").innerText = portfolio.owner.name;

    popup.style.display = "block";
}

function closePopup(){
    document.getElementById("portfolioDetailsPopup").style.display = "none";
}

function openSubcategoryWindow(subcategory){

    const existingPopup = document.querySelector(`.subcategory-popup[data-subcategory="${subcategory}"]`);
    if (existingPopup) return;

    const newPopup = document.createElement("div");
    newPopup.classList.add("subcategory-popup");
    newPopup.style.position = "fixed";
    newPopup.style.display = "block";

    const offsetX = Math.floor(Math.random()*100)-50;
    const offsetY = Math.floor(Math.random()*100)-50;

    const popupWidth = 700;
    const popupHeight = 300;

    const centerX = window.innerWidth/2 - popupWidth/2 + offsetX;
    const centerY = window.innerHeight/2 - popupHeight/2 + offsetY;

    newPopup.style.left = centerX+"px";
    newPopup.style.top = centerY+"px";

    newPopup.setAttribute("data-subcategory", subcategory);

    const header = document.createElement("div");
    header.classList.add("popup-header");

    header.innerHTML = `
        <span class="popup-close" onclick="this.closest('.subcategory-popup').remove()">×</span>
        <h2>${subcategory}</h2>
    `;

    const content = document.createElement("div");
    content.classList.add("content");

    const list = document.createElement("ul");



    if(subcategory === "Education"){

        portfolio.education.forEach((edu)=>{
            const li = document.createElement("li");

            li.innerHTML = `
                <strong>${edu.degree}</strong> at ${edu.school}
                (${edu.start}-${edu.end})
                <br>${edu.description}
            `;

            list.appendChild(li);
        });

    }

    if(subcategory === "Experience"){

        portfolio.experience.forEach((exp)=>{
            const li = document.createElement("li");

            li.innerHTML = `
                <strong>${exp.job_title}</strong> at ${exp.company_name}
                (${exp.start}-${exp.end})
                <br>${exp.description}
            `;

            list.appendChild(li);
        });

    }


    if(subcategory === "Skills"){

        portfolio.skills.forEach((skill)=>{
            const li = document.createElement("li");

            li.innerHTML = `
                <strong>${skill.skill_name}</strong>
                - ${skill.proficiency}%
            `;

            list.appendChild(li);
        });

    }


    if(subcategory === "Projects"){

        portfolio.projects.forEach((project)=>{
            const li = document.createElement("li");

            li.innerHTML = `
                <strong>${project.name}</strong><br>
                <a href="${project.url}" target="_blank">${project.url}</a>
                <br>${project.description}
            `;

            list.appendChild(li);
        });

    }


    if(subcategory === "About Me"){

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>Name:</strong> ${portfolio.owner.name}<br>
            <strong>Mobile:</strong> ${portfolio.owner.mobile}<br>
            <strong>Email:</strong> ${portfolio.owner.email}
        `;

        list.appendChild(li);

    }

    if(list.children.length === 0){
        const li = document.createElement("li");
        li.textContent = "No data available.";
        list.appendChild(li);
    }

    content.appendChild(list);

    newPopup.appendChild(header);
    newPopup.appendChild(content);

    document.body.appendChild(newPopup);

    dragElement(newPopup);
}


function enableDrag(item, container){

    item.addEventListener("dragstart", (e)=>{
        const rect = item.getBoundingClientRect();
        const parent = container.getBoundingClientRect();

        currentDragData = {
            offsetX: e.clientX - rect.left,
            offsetY: e.clientY - rect.top,
            parentLeft: parent.left,
            parentTop: parent.top
        };
    });

    item.addEventListener("dragend",(e)=>{

        item.style.position = "absolute";

        const x = e.clientX - currentDragData.parentLeft - currentDragData.offsetX;
        const y = e.clientY - currentDragData.parentTop - currentDragData.offsetY;

        item.style.left = x+"px";
        item.style.top = y+"px";

        currentDragData = null;
    });
}

function dragElement(el){

    let pos1=0,pos2=0,pos3=0,pos4=0;

    const header = el.querySelector(".popup-header");

    header.onmousedown = dragMouseDown;

    function dragMouseDown(e){
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;

        document.onmouseup = stop;
        document.onmousemove = drag;
    }

    function drag(e){
        e.preventDefault();

        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;

        pos3 = e.clientX;
        pos4 = e.clientY;

        el.style.top = (el.offsetTop - pos2)+"px";
        el.style.left = (el.offsetLeft - pos1)+"px";
    }

    function stop(){
        document.onmouseup=null;
        document.onmousemove=null;
    }
}