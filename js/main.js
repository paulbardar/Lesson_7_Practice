// const btnEl = document.querySelector('.btn-js');
// const addBtnEl = document.querySelector('.addbtn-js');
// const removeBtnEl = document.querySelector('.removebtn-js');


// btnEl.addEventListener('click', () => {
//     console.log('Hello!!!');
// });

// function greet() {
//     alert('Hello!!!');
// }

// addBtnEl.addEventListener('click', (event) => {
//     console.log(event.target);
//     console.log(event.currentTarget);
//     btnEl.addEventListener('click',greet);
// });

// removeBtnEl.addEventListener('click', () => {
//     btnEl.removeEventListener('click', greet);
// });

// const wrapperEl = document.querySelector('.wrapper-js');
// wrapperEl.addEventListener('click', (event) => {
//     if(event.target !== event.currentTarget) {
//         return;
//     } 
//     else {
//         console.log("Wrapper Square clicked");
//     }
// });

// const wrapperBtnsEl = document.querySelector('.wrapper-buttons-js');

// const imgEl = document.querySelector('.img-js');
// wrapperBtnsEl.addEventListener('click', (e) => {
//     if(e.target.nodeName !== 'BUTTON') {
//         return;
//     }

//     const color = e.target.dataset.color;
//     imgEl.style.borderColor = color;
//     console.log(e.target.dataset.color);
// });

// const btnOpenModalEl = document.querySelector('.open-modal-js');
// const modalEl = document.querySelector('.modal-js');
// const btnCloseModalEl = document.querySelector('.close-modal-js');



// btnCloseModalEl.addEventListener('click', () => {
//     modalEl.classList.add('modal-is-hidden');
// });
// btnOpenModalEl.addEventListener('click', () => {
//     modalEl.classList.toggle('modal-is-hidden');
// });
// btnOpenModalEl.addEventListener('click', () => {
//     modalEl.classList.remove('modal-is-hidden');
// });
// function closeModal() {
//     modalEl.classList.add('modal-is-hidden');
// }

// btnCloseModalEl.addEventListener('click', closeModal); 

// modalEl.addEventListener('click', (e) => {
//    if(e.target !== e.currentTarget) return;
//    closeModal();
// });


// Lesson 7 Practice
// Task 1

const decrBtnEl = document.querySelector('.decr-btn-js');
const incrBtnEl = document.querySelector('.incr-btn-js');
const clearBtnEl = document.querySelector('.clear-btn-js');
const textEl = document.querySelector('.text-js');

let counterValue = 0;

function updateUI() {
  textEl.textContent = counterValue;
  decrBtnEl.disabled = counterValue <= 0;
  incrBtnEl.disabled = counterValue >= 5;
}

updateUI();

incrBtnEl.addEventListener('click', () => {
  if (counterValue < 5) {
    counterValue += 1;
    updateUI();
  }
});

decrBtnEl.addEventListener('click', () => {
  if (counterValue > 0) {
    counterValue -= 1;
    updateUI();
  }
});

clearBtnEl.addEventListener('click', () => {
  counterValue = 0;
  updateUI();
});

// Lesson 7 Practice
// Task 2

const refs = {
  car: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  nature:
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  sky: "https://images.unsplash.com/photo-1463947628408-f8581a2f4aca?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
};
 
const wrapperEl = document.querySelector(".buttons-js");
const imgEl = document.querySelector(".img-js");

wrapperEl.addEventListener("click", (event) => {
  if (event.target.nodeName !== "BUTTON") {
    return;
  }

  const key = event.target.dataset.key;

  imgEl.src = refs[key];
  imgEl.alt = key;
});