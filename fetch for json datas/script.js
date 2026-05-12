
const btn = document.getElementById("btn");
const box = document.getElementById("box");

function showData(){
    fetch("json.json").then((res)=>res.json())
    .then((data)=>{
        let shape = "";
        data.forEach(elem => {
            shape+=`<ul><li>${elem.id}</li><li>${elem.name}</li><li>${elem.email}</li></ul>`;
        });
        box.innerHTML = shape;
    })
}
btn.addEventListener("click",showData);