import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js"
const inputBox = document.getElementById('input-box')
const listContainer = document.getElementById('list-container')
const button = document.querySelector('.btn')
 
button.addEventListener('click', addTask)

loadTasks()

function addTask(){
  if(inputBox.value === ''){
    alert('You must write Something')
  }else{
    const li = document.createElement('li')
    const now = dayjs().format('YYYY-MM-DD HH:mm:ss')

    li.innerHTML = `${inputBox.value} <p class="timestamp">${now}</p>`
    listContainer.appendChild(li)
    const span = document.createElement('span')
    span.innerHTML = '\u00d7'
    li.appendChild(span)
    saveTasks()
  }
  inputBox.value = '';
}

listContainer.addEventListener('click', (e) => {
 if(e.target.tagName === 'LI'){
  e.target.classList.toggle('checked')
  saveTasks()
 }else if(e.target.tagName === 'SPAN'){
  e.target.parentElement.remove()
  saveTasks()
 }
})

inputBox.addEventListener('keydown', (e) => {
 if(e.key === 'Enter'){
  button.click()
 }
})


function saveTasks() {
  localStorage.setItem('tasks', listContainer.innerHTML)
}

function loadTasks() {
  listContainer.innerHTML = localStorage.getItem('tasks') || '';
}

 


