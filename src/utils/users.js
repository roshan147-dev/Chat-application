const users = []

// addUser , removeUser, getUser, getUsersInRoom

const addUser = ({id, username, room})=>{
  
    username = username.trim().toLowerCase()
    room = room.trim().toLowerCase()

    if(!username || !room){
        return {
           error: "username and room is required!!"
        }
    }

    // check for existing user
    const existingUser = users.find((user)=>{
        return user.room === room && user.username === username
    })

    // validate existingUser 
    if(existingUser){
        return{
            error: 'Username is in use!!'
        }
    }

    // store user
    const user = {id , username, room}
    users.push(user)
    return {user}
}

// removeUser
const removeUser = (id)=>{
 const index = users.findIndex((user)=> user.id === id)

 if(index !== -1){
      return users.splice(index, 1)[0]
 }
}

// getUser
const getUser = (id)=>{
    return users.find((user)=> user.id === id)
}

// getUsersInRoom
const getUsersInRoom = (room)=>{
    return users.filter((user)=> user.room === room)
}

module.exports = {
    addUser,
    removeUser,
    getUser,
    getUsersInRoom
}