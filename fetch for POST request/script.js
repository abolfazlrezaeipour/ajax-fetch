const text1 = document.getElementById("text1").value; 
const text2 = document.getElementById("text2").value; 
function addPost(e){
    e.preventDefault();
    fetch("https://jsonplaceholder.typicode.com/posts",{
        method : "POST",
        headers :{
            Accept:"application/json, text/plane, */*",
            "Content-Type":"application/json"
        },
        body:JSON.stringify({title:text1, body:text2})
    })
    .then((res)=>{res.json()})
    .then(data=>{
        console.log(data);
    })
}
document.getElementById("addPost").addEventListener("submit",addPost)
