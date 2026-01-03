const socket = io()

// server(emit)--> client(receive)---acknowledage--->server
// Client(emit)--> server(receive)---acknowledage--->Client

// Elements
const $messageform = document.querySelector('#message-form')
const $messageformInput = document.querySelector('input')
const $messageformButton = document.querySelector('#btn')
const $sendLocation = document.querySelector('#send-location')
const $messages = document.querySelector('#messages')


// Templates
const messageTemplate = document.querySelector('#message-template').innerHTML
const locationMessageTemplate = document.querySelector('#location-message-template').innerHTML
const sidebarTemplate = document.querySelector('#sidebar-title').innerHTML

// Options
 const {username , room} = Qs.parse(location.search, {ignoreQueryPrefix: true})

// Disable button initially
$messageformButton.disabled = true
// Enable / disable button based on input
$messageformInput.addEventListener('input', () => {
    $messageformButton.disabled = $messageformInput.value.trim() === ''
})

socket.on('message', (msg) => {
    console.log(msg)
    const html = Mustache.render(messageTemplate,{
        username: msg.username,
        message: msg.text,
        createdAt: moment(msg.createdAt).format('h:mm a')
    })
    $messages.insertAdjacentHTML("beforeend", html)
})

socket.on('locationMessage', (message)=>{
    console.log(message)
    const html = Mustache.render(locationMessageTemplate,{
        username: message.username,
        url : message.url,
        createdAt: moment(message.createdAt).format('h:mm a')
    })
    $messages.insertAdjacentHTML("beforeend", html)
})

socket.on('roomData', ({room, users})=>{
 const html = Mustache.render(sidebarTemplate,{
    room, 
    users
 })
 document.querySelector('#sidebar').innerHTML = html
})

$messageform.addEventListener('submit', (e) => {
    e.preventDefault()
    $messageformButton.disabled = true

    // disable
    let message = e.target.elements.message.value
    socket.emit('Send-message', message, (acknowledgement) => {

        $messageformInput.value = ''
        $messageformInput.focus()


        $messageformButton.disabled = true

        console.log('The message was delivered!', acknowledgement)
    })
})

   $sendLocation.addEventListener('click', () => {
    if (!navigator.geolocation) {
        return alert('geolocation is not supported by your browser')
    }
    $sendLocation.setAttribute('disabled', 'disabled')
    navigator.geolocation.getCurrentPosition((position) => {

        socket.emit('sendLocation', {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
        },()=>{
            $sendLocation.removeAttribute('disabled')
            console.log('Location shared!!')
        })
    })
})

socket.emit('join', {username, room},(error)=>{
  if(error){
    alert(error)
    location.href= '/'
  }
})