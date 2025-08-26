//record and map

// type User = {  
//     id : string, 
//     username : string, 
// }

//type Users = {
//    [key : string] : User,
//}
// type Users = Record<string, User>

// const users : Users = {
//     "afas@da" : {
//         id : "raswer",
//         username : "harkiat"
//     },
//     "adfasf@da" : {
//         id : "raswer",
//         username : "harkiat"
//     },
// }


//map 
// type User = {  
//     name : string, 
//     age : number, 
//     email : string, 
// }

// const users = new Map <string, User>()
// users.set("ras@qdq", {name : "ras", age : 21, email : "ras@qdq"})
// users.set("hark@qdq", {name : "hark", age : 21, email : "hark@qdq "})

// users.get("ras@qdq")
// users.get("hark@qdq")

// users.has("ras@qdq")
// users.has("hark@qdq")

// users.delete("ras@qdq")
// users.delete("hark@qdq")

// users.size
//user.clear()

//Exclude lets you exclude types from a union type


// type EventType = 'click' | 'hover' | 'scroll' | 'resize'
// type ExcludeEvent = Exclude<EventType, 'hover' | 'resize'> //click | scroll

// const handleEvent = (event : ExcludeEvent) => {
//     console.log(`handling even : ${event}`)
// }

// handleEvent('click')
// handleEvent('hover')
// handleEvent('scroll')
// handleEvent('resize')