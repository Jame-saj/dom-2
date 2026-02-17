// option 2 for event handling
function makeYellow() {
  document.body.style.backgroundColor = 'yellow';
}
function makeRed() {
  document.body.style.backgroundColor = 'red';
}

// 3rd style
const btnMakeBlue = document.getElementById('btn-make-blue');
console.log(btnMakeBlue);
btnMakeBlue.onclick = function makeBlue() {
  document.body.style.backgroundColor = 'blue';
};

// 4th style
const btnMakePurple = document.getElementById('btn-make-purple');
// console.log(btnMakePurple);
btnMakePurple.onclick = btnPurple;
function btnPurple() {
  document.body.style.backgroundColor = 'purple';
}

 
// addEventListener\
document
  .getElementById('btn-make-green')
  .addEventListener('click', function makeGreen() {
    document.body.style.backgroundColor = 'green';
  });

// type 2
   document
     .getElementById('btn-make-gold')
     .addEventListener('click', function () {
       document.body.style.backgroundColor = 'goldenrod';
     });
  