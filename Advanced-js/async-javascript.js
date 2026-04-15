const request = new XMLHttpRequest();
const ul = document.querySelector("ul")

request.addEventListener("readystatechange", ()=>{
    if(request.readyState ===  4 && request.status === 200){
        const data = JSON.parse(request.responseText);
        data.forEach(user => {
            const li = document.createElement("li")
            li.innerHTML = user.name;
            ul.appendChild(li)
            li.addEventListener("click",()=>{
                li.innerHTML = (`ID: ${user.id}<br>
                Username: ${user.username}<br>
                Email: ${user.email}<br>
                Phone: ${user.phone}`)
            });
        });
        console.log(data);
    }
    else if(request.readyState === 4){
        console.log("Could not found the resoruce!");
        
    }
})

request.open("Get","https://jsonplaceholder.typicode.com/users")
request.send()


// const request = new XMLHttpRequest();

// request.addEventListener("readystatechange", ()=>{
//     if(request.readyState ===  4 && request.status === 200){
//         const data = JSON.parse(request.responseText);
//         console.log(data);
//     }
//     else if(request.readyState === 4){
//         console.log("Could not found the resoruce!");
        
//     }
// })

// request.open("Get","https://jsonplaceholder.typicode.com/users")
// request.send()