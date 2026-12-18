

var myVariable = "Welcome to CMP-4011 Web-Based Programming Module";
console.log(myVariable);

let letVariable = "This is a let variable"
console.log(letVariable)

const constVariable = "This is a const variable"
console.log(constVariable)

for (i = 0; i < 5; i++) {
  console.log(myVariable + i);
}


let myDate = new Date();
let todaysDate = myDate.toDateString();
let mynewpara = document.querySelector('.mypara');
if (mynewpara) {
  mynewpara.innerHTML = 'Today is ' + todaysDate;
  document.querySelector('.mypara').setAttribute("class", "myparaColor");

  let newPara = document.createElement('p');
  newPara.textContent = "Hello, This is a new Paragraph!";
  newPara.setAttribute("class", "myparaColor");
  let sectionElement = document.querySelector('section');
  sectionElement.parentNode.insertBefore(newPara, sectionElement);



  let benefits = document.querySelector('.benefits');


  let ben = document.createElement('li');
  ben.textContent = 'Helps improve blood circulation (New list item)';

  let lastItem = benefits.lastElementChild;

  benefits.insertBefore(ben, lastItem);


  let items = benefits.children;
  let removeItem = items[items.length - 1];
  benefits.removeChild(removeItem);
}

const hamburger = document.querySelector('#hamburger');
function showNav() {
  document.querySelector('nav ul').classList.toggle('shownav');
}
hamburger.addEventListener('click', showNav);

if (document.querySelector('.mypara')) {
  const todaysDate = new Date().toDateString();
  document.querySelector('.mypara').innerHTML = 'Today is ' + todaysDate;
}

const myForm = document.getElementById('myForm');
const myName = document.getElementById('name');
const myEmail = document.getElementById('email');
const message = document.getElementById('message');
const confirmMessage = document.querySelector('.confirmMessage');

if (myForm) {
  myForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formBody = {
      name: myName.value,
      email: myEmail.value,
      message: message.value
    };

    const requestHeaders = {
      "Content-Type": "application/json"
    };
    fetch('/contact', {
      method: 'POST',
      headers: requestHeaders,
      body: JSON.stringify(formBody)
    })

      .then((response) => {
        return response.json();
      })


      .then((responsedata) => {
        console.log(responsedata);


        // const paraMessage = document.querySelector('.message');
        confirmMessage.textContent =
          `Hi ${responsedata.name}, your message has been received, we will contact you at ${responsedata.email}`;
      })
      .catch(error => console.error(error));

    confirmMessage.textContent = `Hi ${myEmail.value}, your message has been received. We will contact you at ${myEmail.value}.`;
  });
}


let mySchedule = document.querySelector('#schedule');
let localJsonFile = "data.json";

document.addEventListener('DOMContentLoaded', () => {
  fetch(localJsonFile)
    .then(response => response.json())
    .then(responseData => {
      console.log(responseData);

      for (const item of responseData) {

        const schedule = document.createElement('article');
        schedule.setAttribute('class', 'services');


        const imageElement = document.createElement('img');
        imageElement.src = item.imageURL;
        imageElement.alt = item.alt;
        schedule.appendChild(imageElement);


        const styleHeading = document.createElement('h4');
        styleHeading.textContent = item.style;

        const timePara = document.createElement('p');
        timePara.textContent = `Time: ${item.time}`;

        const focusPara = document.createElement('p');
        focusPara.textContent = `Focus: ${item.focus}`;

        const benefitsPara = document.createElement('p');
        benefitsPara.textContent = `Benefits: ${item.benefits}`;

        const levelPara = document.createElement('p');
        levelPara.textContent = `Level: ${item.level}`;


        schedule.appendChild(styleHeading);
        schedule.appendChild(timePara);
        schedule.appendChild(focusPara);
        schedule.appendChild(benefitsPara);
        schedule.appendChild(levelPara);


        const sectionElement = document.querySelector('#schedule');
        if (sectionElement) {
          sectionElement.appendChild(schedule);
        }
      }
    })
    .catch(error => console.error('Fetch error:', error));
})
