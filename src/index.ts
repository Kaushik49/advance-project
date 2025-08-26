// interface User  {
//     id : number,
//     name: string,
//     age: number,
//     email : string, 
//     password : string
// }

// interface UpdatedProps {
//     name : string, 
//     age : number,
//     password : string
// }

//pick 
// type UpdateProps = Pick<User, 'name' | 'age' | 'password'>


//partial 
// type UpdatePropOptional = Partial<UpdateProps>

// function upadateUser ( updatedProps : UpdatePropOptional){
//hit the datebase to update the user
// }
//app.put(route, (req, res) => {
//    upadateUser(req.body)
//})

