const ADMIN_CODE = "0314";

let userRole = "viewer";

let records = JSON.parse(
 localStorage.getItem("records") || "[]"
);

let areas = JSON.parse(
 localStorage.getItem("areas") || "[]"
);

let alertText = localStorage.getItem("alertText") || "";

let currentName = "";

// SHOW ADMIN CODE FIELD

function checkRole(){

 let role = document.getElementById("role").value;

 document.getElementById("codeBox").style.display =
 role === "admin" ? "block" : "none";
}

// LOGIN

function login(){

 let name = document.getElementById("uname").value.trim();
 let role = document.getElementById("role").value;
 let code = document.getElementById("accessCode").value;

 let error = document.getElementById("error");

 if(!name){
  error.innerText = "Please enter your name";
  return;
 }

 if(role === "admin" && code !== ADMIN_CODE){
  error.innerText = "Incorrect Admin Code!";
  return;
 }

 currentName = name;
 userRole = role;

 document.getElementById("profile").innerText =
 name + " | " + role.toUpperCase();

 document.getElementById("login").style.display = "none";
 document.getElementById("site").style.display = "block";

 document.getElementById("adminForm").style.display =
 role === "admin" ? "block" : "none";

 document.getElementById("areaForm").style.display =
 role === "admin" ? "block" : "none";

 document.getElementById("alertForm").style.display =
 role === "admin" ? "block" : "none";

 render();
}

// LOGOUT

function logout(){

 document.getElementById("site").style.display = "none";
 document.getElementById("login").style.display = "block";

 document.getElementById("uname").value = "";
 document.getElementById("accessCode").value = "";
 document.getElementById("error").innerText = "";

 document.getElementById("role").value = "viewer";

 checkRole();
}

// NAVIGATION

function show(id){

 document.querySelectorAll("section").forEach(s=>{
  s.style.display = "none";
 });

 document.getElementById(id).style.display = "block";

 if(id === "report"){
  updateReport();
 }
}

// ADD DAILY DATA

function addData(){

 if(userRole !== "admin"){
  alert("Admin access only!");
  return;
 }

 let r = document.getElementById("river").value.trim();
 let w = document.getElementById("water").value;
 let d = document.getElementById("date").value;
 let n = document.getElementById("notes").value.trim();

 if(!r || w === "" || !d){
  alert("Please fill all required fields");
  return;
 }

 records.push({r,w,d,n});

 localStorage.setItem("records",JSON.stringify(records));

 render();

 document.getElementById("river").value = "";
 document.getElementById("water").value = "";
 document.getElementById("date").value = "";
 document.getElementById("notes").value = "";

 alert("Daily data saved successfully!");
}

// PUBLISH ALERT

function sendAlert(){

 if(userRole !== "admin"){
  alert("Admin access only!");
  return;
 }

 let m = document.getElementById("message").value.trim();

 if(!m){
  alert("Enter an emergency message");
  return;
 }

 alertText = m;

 localStorage.setItem("alertText",m);

 document.getElementById("message").value = "";

 render();

 alert("Emergency alert published!");
}

// ADD AFFECTED AREA

function addArea(){

 if(userRole !== "admin"){
  alert("Admin access only!");
  return;
 }

 let a = document.getElementById("area").value.trim();

 if(!a){
  alert("Enter an area name");
  return;
 }

 areas.push(a);

 localStorage.setItem("areas",JSON.stringify(areas));

 document.getElementById("area").value = "";

 render();
}

// SAFE TEXT DISPLAY

function addText(parent,text){

 let item = document.createElement("td");

 item.textContent = text;

 parent.appendChild(item);
}

// DISPLAY DATA

function render(){

 let table = document.getElementById("records");

 table.replaceChildren();

 records.forEach(x=>{

  let tr = document.createElement("tr");

  addText(tr,x.d);
  addText(tr,x.r);
  addText(tr,x.w+" m");
  addText(tr,x.n);

  table.appendChild(tr);
 });

 let last = records[records.length-1];

 document.getElementById("level").innerText =
 last ? last.w+" metres" : "No data";

 document.getElementById("riverName").innerText =
 last ? last.r : "No data";

 document.getElementById("status").innerText =
 last ? "Data recorded successfully" : "Waiting for data";

 let areaList = document.getElementById("areas");

 areaList.replaceChildren();

 areas.forEach(a=>{

  let li = document.createElement("li");

  li.textContent = a;

  areaList.appendChild(li);
 });

 document.getElementById("alertView").textContent =
 alertText || "No emergency alert.";

 document.getElementById("alertBox").textContent =
 alertText || "No emergency alert recorded.";
}

// REPORT

function updateReport(){

 let last = records[records.length-1];

 document.getElementById("reportUser").innerText =
 "Prepared for: " + currentName;

 document.getElementById("reportDate").innerText =
 "Report date: " + new Date().toLocaleDateString();

 document.getElementById("reportLevel").innerText =
 last ? "River: "+last.r+
 " | Water Level: "+last.w+" metres"
 : "No water level data available.";

 document.getElementById("reportAlert").innerText =
 "Emergency Alert: " + (alertText || "No alert");
}