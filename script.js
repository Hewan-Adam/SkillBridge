<<<<<<< HEAD
const apiKey = 'd280881ca51e8ef6c5c9675608ae8499';
const cityInput = document.getElementById('search');
const cityElem = document.getElementById('city');
const tempElem = document.getElementById('temperature');
const conditionElem = document.getElementById('condition');
const humidityElem = document.getElementById('humidity');
const windElem = document.getElementById('wind');
const visibilityElem = document.getElementById('visibility');

async function fetchWeather(city = 'Addis Ababa') {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();
        
        cityElem.textContent = data.name.toUpperCase();
        tempElem.textContent = `${Math.round(data.main.temp)}°`;
        conditionElem.textContent = data.weather[0].description;
        humidityElem.textContent = `${data.main.humidity}%`;
        windElem.textContent = `${data.wind.speed} km/h`;
        visibilityElem.textContent = `${data.visibility / 1000} km`;

    } catch (error) {
        alert('City not found!');
        console.error(error);
    }
}

// Search city when user presses Enter
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchWeather(cityInput.value);
        cityInput.value = '';
    }
});

// Load default city
fetchWeather();
=======
// Array to store students
let students = [];
let nextId = 1;

// ADD STUDENT
function addStudent() {
  const nameInput = document.getElementById("name");
  const gradeInput = document.getElementById("grade");

  const name = nameInput.value;
  const grade = Number(gradeInput.value);

  if (name === "" || grade === "") {
    alert("Please enter name and grade");
    return;
  }

  const student = {
    id: nextId++,
    name: name,
    grade: grade
  };

  students.push(student);

  nameInput.value = "";
  gradeInput.value = "";

  displayStudents();
}

// DISPLAY STUDENTS
function displayStudents() {
  const list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach(student => {
    const row = `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.grade}</td>
        <td>
          <button onclick="editStudent(${student.id})">Edit</button>
          <button onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      </tr>
    `;
    list.innerHTML += row;
  });
}

// DELETE STUDENT
function deleteStudent(id) {
  students = students.filter(student => student.id !== id);
  displayStudents();
}

// EDIT STUDENT GRADE
function editStudent(id) {
  const newGrade = prompt("Enter new grade:");

  if (newGrade === null) return;

  const student = students.find(s => s.id === id);
  student.grade = Number(newGrade);

  displayStudents();
}

// CALCULATE AVERAGE
function calculateAverage() {
  if (students.length === 0) return;

  let sum = 0;

  students.forEach(s => sum += s.grade);

  const average = sum / students.length;

  document.getElementById("result").textContent =
    "Class Average: " + average.toFixed(2);
}

// FIND TOP STUDENT
function findTopStudent() {
  if (students.length === 0) return;

  let top = students[0];

  students.forEach(s => {
    if (s.grade > top.grade) top = s;
  });

  document.getElementById("result").textContent =
    "Top Student: " + top.name + " (" + top.grade + ")";
}
>>>>>>> 47223bf977b7f51940f23005818810eee12499f4
