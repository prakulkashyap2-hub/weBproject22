/* ===== PROFESSIONAL DATA ===== */
const PROFESSIONS = [
  {name:'Arjun Mehta',role:'Web Developer',price:'₹25,000',rating:4.9,loc:'Delhi',photo:'https://randomuser.me/api/portraits/men/32.jpg'},
  {name:'Neha Sharma',role:'Designer',price:'₹18,000',rating:4.8,loc:'Pune',photo:'https://randomuser.me/api/portraits/women/44.jpg'},
  {name:'Rahul Nair',role:'Photographer',price:'₹15,000',rating:4.7,loc:'Mumbai',photo:'https://randomuser.me/api/portraits/men/65.jpg'},
  {name:'Sanjay Verma',role:'Plumber',price:'₹500',rating:4.5,loc:'Jaipur',photo:'https://randomuser.me/api/portraits/men/18.jpg'},
  {name:'Ajay Kumar',role:'Electrician',price:'₹600',rating:4.6,loc:'Noida',photo:'https://randomuser.me/api/portraits/men/77.jpg'},
  {name:'Priya Singh',role:'Tutor',price:'₹1,000/hr',rating:4.9,loc:'Lucknow',photo:'https://randomuser.me/api/portraits/women/68.jpg'},
  {name:'Dr. Aarav Kapoor',role:'Doctor',price:'₹800',rating:4.9,loc:'Pune',photo:'https://randomuser.me/api/portraits/men/40.jpg'},
  {name:'Adv. Riya Sinha',role:'Lawyer',price:'₹3,000',rating:4.7,loc:'Mumbai',photo:'https://randomuser.me/api/portraits/women/22.jpg'},
  {name:'Karan Patel',role:'Fitness Trainer',price:'₹1,200',rating:4.8,loc:'Ahmedabad',photo:'https://randomuser.me/api/portraits/men/90.jpg'}
];

const proList = document.getElementById('proList');

/* RENDER */
function renderPros(list){
  proList.innerHTML='';
  list.forEach(p=>{
    proList.innerHTML+=`
    <div class="card">
      <div class="dp"><img src="${p.photo}"></div>
      <div style="text-align:center">
        <h3>${p.name}</h3>
        <div class="verified">${p.role}</div>
        <p>${p.loc} • ⭐${p.rating}</p>
        <strong>${p.price}</strong>
      </div>
    </div>`;
  });
}
renderPros(PROFESSIONS);

/* SEARCH */
['topSearch','searchInput'].forEach(id=>{
  document.getElementById(id).addEventListener('input',e=>{
    const q=e.target.value.toLowerCase();
    renderPros(PROFESSIONS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      p.loc.toLowerCase().includes(q)
    ));
  });
});

/* CATEGORY FILTER */
document.querySelectorAll('.cat').forEach(c=>{
  c.onclick=()=>renderPros(
    PROFESSIONS.filter(p =>
      p.role.toLowerCase().includes(c.innerText.toLowerCase())
    )
  );
});

/* AUTH */
const loginPage=document.getElementById('loginPage');
const appPage=document.getElementById('appPage');

function login(){
  if(username.value && password.value){
    localStorage.setItem('hireproLogin','1');
    showApp();
  }else alert("Enter username & password");
}
function showApp(){
  loginPage.style.display="none";
  appPage.style.display="block";
}
function logout(){
  localStorage.removeItem('hireproLogin');
  location.reload();
}
if(localStorage.getItem('hireproLogin')) showApp();