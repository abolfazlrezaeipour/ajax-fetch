// const btn = document.getElementById("btn");
// const text = document.getElementById("text");
// function getText(){
//     fetch("testfile.txt").then(
//         function(res){
//             return res.text();
//         }
//     ).then((data)=>{
//         text.innerHTML = data;
//     })
// }
// btn.addEventListener("click",getText)

// ========================================
const btn = document.getElementById("btn");
const text = document.getElementById("text");

function getText(){
    fetch("testfile.txt").then((res)=>res.text())
    .then((data)=>{
        text.innerText = data;
        text.classList.add("active");
    })
}
btn.addEventListener("click",getText)