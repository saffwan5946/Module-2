function CreateUser (name,email){
    this.name = name;
    this.email = email;
}

CreateUser.prototype.login = function (){
    console.log("Log In!");
    
}

CreateUser.prototype.logout = function (){
    console.log("Log Out!");
    
}


const user = new CreateUser("ali","ali@gmail.com")
console.log(user);




// --------------------------------------------------------

// function CreateUser2 (name,email){
//     this.name = name;
//     this.email = email;
// }

// // emoty obj 
// // this -> empty obj 
// // return this

// const user = new CreateUser2("s","s@gmail.com")

// console.log(user);




// ---------------------------------------------------------
// prototype isfree space only in function 
// function user(name, email) {
//     return { name, email }
// }

// if (user.prototype) {
//     console.log("YES");
// }
// else {
//     console.log("NO");
// }

// console.log(user.prototype);

// console.log(user("Saffwan", "saffwan@gmail.com"));

// const usermethods = {
//     login: function () {
//         console.log("Log In!");
//     },
//     logout: function () {
//         console.log("Log Out!");
//     }
// }


// function createuser(name, email) {
//     const user = Object.create(usermethods)
//     user.name = name;
//     user.email =email;

//     return user
// }

// console.log(createuser("ali","ali@gmail.com"));
// user.login()






// ----------------------------------------------------------
// const obj1 = {
//     key1:"value1",
//     key2:"value2"
// }
// const obj2 = Object.create(obj1)
// obj2.key3 = "value3"

// console.log(obj2.key1);



// ------------------------------------------------------------
// function createuser(name, email) {
//     const user = {
//         name: name,
//         email: email,
//         login: function () {
//             console.log("Log In!");
//         },
//         logout: function () {
//             console.log("Log Out!");
//         }
//     }
//     return user
// }

// console.log(createuser("Saffwan","saffwan@gmail.com"));
// console.log(createuser("Ali","ali@gmail.com"));




// ------------------------------------------------------------
// const userone = {
//     name:"Saffwan",
//     email:"saffwan@gmail.com",
//     login : function (){
//         console.log("Log In!");
//     },
//     logout : function (){
//         console.log("Log Out!");
//     }
// }

// const usertwo = {
//     name:"Ali",
//     email:"ali@gmail.com",
//     login : function (){
//         console.log("Log In!");
//     },
//     logout : function (){
//         console.log("Log Out!");
//     }
// }


// userone.login();
// userone.logout();


