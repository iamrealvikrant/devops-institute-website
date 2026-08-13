const courses=[
 {icon:"🐧",title:"Linux Administration",level:"Beginner → Advanced",time:"8 Weeks",desc:"Master Linux commands, users, permissions, processes, networking, SSH, systemd and troubleshooting.",topics:["Shell scripting","SSH","Networking","Systemd"]},
 {icon:"☁️",title:"AWS Cloud & Infrastructure",level:"Beginner → Intermediate",time:"8 Weeks",desc:"Build cloud fundamentals with EC2, VPC, IAM, EBS, Load Balancer, CloudWatch and secure architectures.",topics:["EC2","VPC","IAM","CloudWatch"]},
 {icon:"♾️",title:"DevOps Engineering",level:"Intermediate",time:"10 Weeks",desc:"Learn the complete DevOps lifecycle: source control, builds, artifacts, CI/CD, deployment and operations.",topics:["Git","Maven","Jenkins","CI/CD"]},
 {icon:"🐳",title:"Docker & Containers",level:"Beginner → Intermediate",time:"5 Weeks",desc:"Containerize applications, create images, manage registries, networking, volumes and Docker Compose.",topics:["Images","Compose","Registry","Networking"]},
 {icon:"☸️",title:"Kubernetes",level:"Intermediate → Advanced",time:"8 Weeks",desc:"Learn workloads, Services, Gateway API, configuration, storage, Helm, troubleshooting and production concepts.",topics:["K8s","Gateway API","Helm","Troubleshooting"]},
 {icon:"🏗️",title:"Terraform & Ansible",level:"Intermediate",time:"6 Weeks",desc:"Automate infrastructure and configuration using Infrastructure as Code and repeatable deployment patterns.",topics:["Terraform","Ansible","IaC","Automation"]}
];

const grid=document.getElementById("courseGrid");
function renderCourses(filter=""){
  grid.innerHTML=courses.filter(c=>(c.title+" "+c.desc+" "+c.topics.join(" ")).toLowerCase().includes(filter.toLowerCase()))
  .map((c,i)=>`<article class="course"><div class="course-icon">${c.icon}</div><h3>${c.title}</h3><p>${c.desc}</p><div class="course-meta"><span>${c.level}</span><span>${c.time}</span></div><button class="btn secondary courseBtn" data-i="${i}">View Course →</button></article>`).join("");
}
renderCourses();
document.getElementById("courseSearch").addEventListener("input",e=>renderCourses(e.target.value));

const modal=document.getElementById("modal"), modalContent=document.getElementById("modalContent");
grid.addEventListener("click",e=>{
 const btn=e.target.closest(".courseBtn"); if(!btn)return;
 const c=courses[Number(btn.dataset.i)];
 modalContent.innerHTML=`<div class="eyebrow">COURSE DETAILS</div><h2>${c.icon} ${c.title}</h2><p>${c.desc}</p><h3>What you'll learn</h3><div class="tags">${c.topics.map(t=>`<span>${t}</span>`).join("")}</div><div style="margin-top:24px"><button class="btn primary" onclick="closeCourse()">I'm Interested</button></div>`;
 modal.classList.add("show");modal.setAttribute("aria-hidden","false");
});
function closeCourse(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true");location.hash="contact"}
document.getElementById("closeModal").onclick=closeCourse;
modal.addEventListener("click",e=>{if(e.target===modal)closeCourse()});

document.getElementById("themeBtn").onclick=()=>{
 document.body.classList.toggle("light");
 document.getElementById("themeBtn").textContent=document.body.classList.contains("light")?"☀":"☾";
};
document.getElementById("menuBtn").onclick=()=>document.querySelector(".topbar").classList.toggle("nav-open");
document.querySelectorAll("nav a").forEach(a=>a.onclick=()=>document.querySelector(".topbar").classList.remove("nav-open"));

document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();
 document.getElementById("formMsg").textContent="Thanks! Your interest has been recorded on this demo page.";
 e.target.reset();
});
document.getElementById("year").textContent=new Date().getFullYear();
