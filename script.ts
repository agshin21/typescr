let num: number = 5
let username: string = "User"
let isLoading: boolean = true
let usernames: string[] = ["user1", "user2"]
let numbers: number[] = [1, 2, 3, 4]
let tuple: [number, string, boolean] = [6, "Hi", true]

enum Role {
    Admin = "Admin",
    User = "User",
    Guest = "Guest"
}

function getPermissions(role: Role) {
    switch (role) {
        case Role.Admin:
        return
        case Role.User:
        return
        case Role.Guest:
        return
        default:
        return    
    }
}

const adminUser = getPermissions(Role.Admin)
const defaultUser = getPermissions(Role.User)
const guestUser = getPermissions(Role.Guest)

function calculateSum(a: number, b: number): number {
    return a + b
}

let sum = calculateSum(5, 4)

interface User {
    name?: string;
    surname?: string;
    age?: number
}

interface Admin extends User{
    role: Role.Admin
}

type OptionalUser = Partial<User>
type ReadOnlyUser = Readonly<User>

let user: Admin = {
    name: "Ilkin",
    surname: "Ibadov",
    age: 26,
    role: Role.Admin
}

let user2: OptionalUser = {
    name: "Aysel",
}

async function getProductsData() {
    try {
        const res = await fetch("")

        if(res.ok){
            const data = await res.json()
            return data
        }
    } catch (error) {
        
    }
}

