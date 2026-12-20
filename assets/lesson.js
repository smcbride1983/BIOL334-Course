/* Shared guided-lesson navigation and practice-question feedback. */
const tabs = Array.from(document.querySelectorAll('#lessons button'));
const lessons = Array.from(document.querySelectorAll('.lesson'));
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const topic = document.querySelector('#topic');
const watchLecture = document.querySelector('#watch-lecture');
const lectureVideo = document.querySelector('#lecture-video');
const lectureFrame = lectureVideo.querySelector('iframe');
const lectureLink = lectureVideo.querySelector('a');
let activeLesson = 0;
let activeSlide = 0;

function show(lessonIndex, slideIndex, moveFocus = true) {
  lessons[activeLesson].hidden = true;
  tabs[activeLesson].setAttribute('aria-current', 'false');
  if (lessonIndex !== activeLesson) setLectureOpen(false);
  activeLesson = lessonIndex;
  activeSlide = slideIndex;
  const lesson = lessons[activeLesson];
  const slides = Array.from(lesson.querySelectorAll('section'));
  lesson.hidden = false;
  document.querySelector('#powerpoint').hidden = !tabs[activeLesson].dataset.deck;
  watchLecture.hidden = !tabs[activeLesson].dataset.video;
  topic.replaceChildren(...slides.map((slide, index) => new Option(slide.querySelector('h3').textContent, index)));
  topic.value = activeSlide;
  const tab = tabs[activeLesson];
  tab.setAttribute('aria-current', 'true');
  document.querySelector('#lesson-title').textContent = tab.querySelector('b').textContent.trim() + ' · ' + tab.textContent.slice(tab.querySelector('b').textContent.length).trim();
  document.querySelector('#position').textContent = `Slide ${activeSlide + 1} of ${slides.length}`;
  const progress = document.querySelector('progress');
  progress.max = slides.length;
  progress.value = activeSlide + 1;
  const lastSlide = activeSlide === slides.length - 1;
  const lastLesson = activeLesson === lessons.length - 1;
  back.disabled = activeSlide === 0;
  next.textContent = lastSlide ? (lastLesson ? 'Restart chapter' : 'Next lesson') : 'Continue';
  slides.forEach((slide, index) => { slide.hidden = index !== activeSlide; });
  if (moveFocus) slides[activeSlide].querySelector('h3').focus();
}


function setLectureOpen(open) {
  lectureVideo.hidden = !open;
  watchLecture.setAttribute('aria-expanded', String(open));
  watchLecture.textContent = open ? 'Hide lecture' : 'Watch lecture';
  if (open) {
    const id = tabs[activeLesson].dataset.video;
    lectureFrame.title = document.querySelector('#lesson-title').textContent + ' lecture video';
    lectureFrame.src = 'https://www.youtube-nocookie.com/embed/' + id;
    lectureLink.href = 'https://youtu.be/' + id;
  } else {
    lectureFrame.removeAttribute('src');
  }
}

watchLecture.addEventListener('click', () => setLectureOpen(lectureVideo.hidden));
tabs.forEach((tab, index) => tab.addEventListener('click', () => show(index, 0)));
topic.addEventListener('change', () => show(activeLesson, Number(topic.value), false));
back.addEventListener('click', () => show(activeLesson, activeSlide - 1));
next.addEventListener('click', () => {
  const count = lessons[activeLesson].querySelectorAll('section').length;
  if (activeSlide + 1 < count) show(activeLesson, activeSlide + 1);
  else show((activeLesson + 1) % lessons.length, 0);
});
document.querySelector('#powerpoint').addEventListener('click', () => {
  const href = tabs[activeLesson].dataset.deck;
  if (!href) return;
  const link = document.createElement('a');
  link.href = href;
  link.download = href.split('/').pop();
  link.click();
});
document.querySelectorAll('.question').forEach(form => {
  const feedback = form.querySelector('.feedback');
  form.addEventListener('change', () => { feedback.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const choice = form.querySelector('input:checked');
    if (!choice) {
      feedback.textContent = 'Choose an answer first.';
      return;
    }
    feedback.textContent = choice.value === form.dataset.correct
      ? 'Correct. ' + form.dataset.explanation
      : 'Try again. Review the evidence and choose another answer.';
  });
});
show(0, 0, false);
