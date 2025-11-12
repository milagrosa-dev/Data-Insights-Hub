let slideIndex = 0;
showSlides(slideIndex);

// Next/previous controls
function changeSlide(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");

  if (n >= slides.length) { slideIndex = 0; }
  if (n < 0) { slideIndex = slides.length - 1; }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex].style.display = "block";
  dots[slideIndex].className += " active";
}

// Automatic slide
setInterval(function() {
  changeSlide(1);
}, 5000); // Change slide every 5 seconds
function checkQuiz() {
  const answers = {
    q1: 'b',
    q2: 'a',
    q3: 'a',
    q4: 'a'
  };

  let score = 0;
  for (let q in answers) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    if (selected && selected.value === answers[q]) {
      score++;
    }
  }

  const total = Object.keys(answers).length;
  document.getElementById('quizResult').textContent =
    `You got ${score} out of ${total} correct! 🎉`;

  if(score === total){
    document.getElementById('quizResult').textContent += " Perfect score! You're a data wizard! 🧙‍♂️";
  } else if(score >= total/2){
    document.getElementById('quizResult').textContent += " Nice! Keep learning and you'll master it! 💪";
  } else {
    document.getElementById('quizResult').textContent += " Don't worry! Keep practicing and you'll improve! 📚";
  }
}