class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.score = 0;
    }
    login() {
        console.log(`${this.name} has logged in`);
        return this
    }
    logout() {
        console.log(`${this.name} has logged out`);
        return this

    }
    incscore() {
        this.score++
        console.log(`${this.name} score is -> ${this.score}`);
        return this

    }
}

class Admin extends User{
    constructor(name,email,role){
        super(name,email)
        this.role  =role 
    }
    deleteUser(user){
        users = users.filter(u=>u.email!==user.email)
    }

}


const userOne = new User("Saffwan", "saffwan@gmail.com")
const userTwo = new User("Ali", "ali@gmail.com")
const userAdmin = new Admin("Admin","admin@gmail.com","role")

let users = [userOne,userTwo]
console.log(users);

console.log(userAdmin);
userAdmin.deleteUser(userOne)
console.log(users);



// -------------------------------------------------------
// userOne.login()
// console.log(userOne);
// userOne.logout()
// userOne.incscore()
// userTwo.login()
// console.log(userTwo);
// userTwo.logout()
// userTwo.incscore()
