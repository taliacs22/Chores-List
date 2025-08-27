//Retrieve all the ids for buttons ,input box , list
//Create a function where you can add a chore and cancel a chore 
// Use eventlistener for the buttons
//Push input value into list
//Create an empty array that will store all the chores written in the input box
//Push the input value into the array
//Add the items as list items in the unordered list using innerHTML and add <li></li>
// Create a variable, listItems, to hold all the HTML for the list items
// Assign it to an empty string to begin with - this is to improve the performance and manipulate the DOM less
// Render the listItems inside the unordered list using ulEl.innerHTML 
//Create a renderChores() function 
//Wrap the code from 'let listItems' below in a renderLeads() function
//Call the renderChores() in the code with addButton
//Clear out the input field e.g inputEl.value = ""
//Add a template where it says list items +=. Make sure to remove the "" and add ${around the variables}

//LOCAL STORAGE 
//Local storage variable is accessible via JS, no need to go on google chrome to access it 
//Local storage item consists of (key:value)- any chore inputted is saved and remembered by local storage
//Value - A String specifying the value of the key you want to set the value o
//Key - A String specifying the name of the key you want to set the value of
// Local storage order : saSet item , get item, clear ()
//Limitation with local storage only supports strings
//So convert myChores array to a string by using json.stringify
//Save the myChores array to local storage using localStorage.set item & JSON.stringify
//Now get the saved chores from local storage using localStorage.get item & JSON.parse& store it in a variable called choresFromLocalStorage 
//Parse converts a string into an array so new added items(from input) can be pushed into the array when page reloads
// Null means there's no data stored in local storage
// Check if choresFromLocalStorage is truthy
// If so, set myChores to its value and call renderChores()

//CANCEL BUTTON
//Listen for double clicks on the delete button (google it!)
//When clicked, clear localStorage, myChores, and the DOM


let myChores = [] //Empty array to save the chores
const ulEl = document.getElementById("ul-el")
const inputEl = document.getElementById("input-el")//const variables can't be reassigned

const addButton = document.getElementById("add-btn")
const cancelButton = document.getElementById("cancel-btn")

//If present load chores from Local storage
let choresFromLocalStorage = JSON.parse(localStorage.getItem("myChores"));//add JSON parse 1st (retrieved string)

if (choresFromLocalStorage) { //if chores stored in local storage is present/truthy but it has to be parsed into an array hence step above
    myChores = choresFromLocalStorage//set value to choresFromLocalStrorage

    renderChores()
}

cancelButton.addEventListener("dblclick",function(){
    localStorage.clear()
    myChores= []
    renderChores()


})

addButton.addEventListener("click", function(){
    myChores.push(inputEl.value) //.value gets the input value
    inputEl.value = " "//this clears the input text by assignng it back to an empty string
    localStorage.setItem("myChores",JSON.stringify(myChores)) //converts array into a string so the data is now saved in local storage

    renderChores()

    // console.log( localStorage.getItem("myChores") )// This shows that the item is saved by logging it out
})

function renderChores(){
    let listItems = ""

for (let i=0; i < myChores.length; i++ ){
    listItems += 
    `<li> ${myChores[i]} </li>`//+= will take the previous value and add it to the current value
        
}

ulEl.innerHTML = listItems


}


