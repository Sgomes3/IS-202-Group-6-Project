const STORAGE_KEY = "is202-deliverable5-data";

const seed = {
  categories: [{id:1,name:"Sports Kits"},{id:2,name:"Outdoor Games"},{id:3,name:"Accessories"}],
  products: [
    {id:1,categoryId:1,name:"Deluxe Ball Kit",description:"Premium multi-size sports playground ball package.",price:35,stock:45},
    {id:2,categoryId:2,name:"Hathaway Bocce Set",description:"Heavy duty tournament-grade outdoor bocce set.",price:91,stock:15},
    {id:3,categoryId:2,name:"Official Tetherball Set",description:"Metal base and regulation tetherball assembly.",price:73,stock:8},
    {id:4,categoryId:3,name:"Ball Pump and Needle",description:"Compact portable pump for game equipment.",price:18,stock:60},
    {id:5,categoryId:3,name:"Equipment Carry Bag",description:"Durable carry bag for ball kit storage.",price:24,stock:32}
  ],
  customers: [
    {id:1,firstName:"Abhi",lastName:"Chandu",email:"abhi@umbc.edu",phone:"555-0192"},
    {id:2,firstName:"Shruti",lastName:"Gomes",email:"shruti@umbc.edu",phone:"555-0143"},
    {id:3,firstName:"Cheta",lastName:"Obi",email:"cheta@umbc.edu",phone:"555-0176"}
  ],
  orders: [
    {id:1001,customerId:1,productId:1,quantity:1,total:35,status:"Shipped",date:"2026-11-28"},
    {id:1002,customerId:2,productId:2,quantity:1,total:91,status:"Processing",date:"2026-12-01"},
    {id:1003,customerId:3,productId:3,quantity:1,total:73,status:"Delivered",date:"2026-12-03"}
  ]
};

function loadData(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||structuredClone(seed)}catch{return structuredClone(seed)}}
function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data))}
let data=loadData();

const money=value=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);
const customerName=id=>{const c=data.customers.find(x=>x.id===id);return c?`${c.firstName} ${c.lastName}`:"Unknown"};
const productName=id=>data.products.find(x=>x.id===Number(id))?.name||"Unknown";
const categoryName=id=>data.categories.find(x=>x.id===id)?.name||"Uncategorized";

function renderDashboard(){
  document.getElementById("metric-products").textContent=data.products.length;
  document.getElementById("metric-customers").textContent=data.customers.length;
  document.getElementById("metric-orders").textContent=data.orders.length;
  document.getElementById("metric-revenue").textContent=money(data.orders.reduce((sum,o)=>sum+o.total,0));
  document.getElementById("inventory-health").innerHTML=data.products.slice(0,4).map(p=>`<div class="health-row"><span>${p.name}</span><span class="badge ${p.stock<10?"low":""}">${p.stock} units</span></div>`).join("");
  document.getElementById("recent-orders").innerHTML=data.orders.slice(-4).reverse().map(o=>`<div class="order-row"><div><strong>#${o.id}</strong><br><small>${customerName(o.customerId)}</small></div><span class="badge pending">${o.status}</span></div>`).join("");
}

function renderCatalog(){
  const query=document.getElementById("catalog-search").value.trim().toLowerCase();
  document.getElementById("catalog-grid").innerHTML=data.products.filter(p=>{
    const hay=`${p.name} ${categoryName(p.categoryId)} ${p.description}`.toLowerCase();
    return hay.includes(query);
  }).map(p=>`<article class="product-card"><span class="category">${categoryName(p.categoryId)}</span><h3>${p.name}</h3><p>${p.description}</p><div class="health-row"><strong class="price">${money(p.price)}</strong><span class="badge ${p.stock<10?"low":""}">${p.stock} in stock</span></div></article>`).join("");
}

function renderOrders(){
  document.getElementById("order-table").innerHTML=data.orders.slice().reverse().map(o=>`<tr><td>#${o.id}</td><td>${customerName(o.customerId)}</td><td>${productName(o.productId)}</td><td>${o.quantity}</td><td>${money(o.total)}</td><td><span class="badge ${o.status==="Pending"?"pending":""}">${o.status}</span></td><td>${o.date}</td></tr>`).join("");
}

function renderInventory(){
  document.getElementById("inventory-table").innerHTML=data.products.map(p=>`<tr><td><strong>${p.name}</strong></td><td>${categoryName(p.categoryId)}</td><td>${money(p.price)}</td><td>${p.stock}</td><td><span class="badge ${p.stock<10?"low":""}">${p.stock<10?"Low stock":"Available"}</span></td></tr>`).join("");
}

function renderProductSelect(){
  document.getElementById("product-select").innerHTML=data.products.map(p=>`<option value="${p.id}">${p.name} — ${money(p.price)}</option>`).join("");
  updateTotal();
}

function updateTotal(){
  const product=data.products.find(p=>p.id===Number(document.getElementById("product-select").value));
  const quantity=Number(document.querySelector('[name="quantity"]').value)||0;
  document.getElementById("order-total").textContent=money(product?product.price*quantity:0);
}

function renderAll(){renderDashboard();renderCatalog();renderOrders();renderInventory();renderProductSelect()}

document.querySelectorAll(".nav-link").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(button.dataset.screen).classList.add("active");
  document.getElementById("page-title").textContent=button.textContent;
}));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>document.querySelector(`[data-screen="${button.dataset.go}"]`).click()));
document.getElementById("catalog-search").addEventListener("input",renderCatalog);
document.getElementById("product-select").addEventListener("change",updateTotal);
document.querySelector('[name="quantity"]').addEventListener("input",updateTotal);
document.getElementById("print-report").addEventListener("click",()=>window.print());
document.getElementById("reset-demo").addEventListener("click",()=>{data=structuredClone(seed);saveData();renderAll();document.getElementById("form-message").textContent="Demo data restored.";});

document.getElementById("order-form").addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.currentTarget;
  const values=new FormData(form);
  const email=values.get("email").trim();
  const product=data.products.find(p=>p.id===Number(values.get("productId")));
  const quantity=Number(values.get("quantity"));
  if(quantity>product.stock){document.getElementById("form-message").textContent=`Only ${product.stock} units are available.`;return}
  let customer=data.customers.find(c=>c.email.toLowerCase()===email.toLowerCase());
  if(!customer){customer={id:data.customers.length?Math.max(...data.customers.map(c=>c.id))+1:1,firstName:values.get("firstName").trim(),lastName:values.get("lastName").trim(),email,phone:values.get("phone").trim()};data.customers.push(customer)}
  const order={id:data.orders.length?Math.max(...data.orders.map(o=>o.id))+1:1001,customerId:customer.id,productId:product.id,quantity,total:product.price*quantity,status:values.get("status"),date:new Date().toISOString().slice(0,10)};
  data.orders.push(order);product.stock-=quantity;saveData();renderAll();form.reset();renderProductSelect();document.getElementById("form-message").textContent=`Order #${order.id} submitted for ${customer.firstName} ${customer.lastName}.`;
});

renderAll();
