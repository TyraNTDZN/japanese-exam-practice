(() => {
  const stops = document.getElementById('fieldStops')
  for (const chapter of [...earlyLessons, ...laterLessons]) {
    const stop = document.createElement('button')
    stop.type = 'button'
    stop.dataset.lesson = chapter.id
    const number = document.createElement('b')
    number.textContent = String(chapter.id).padStart(2, '0')
    const name = document.createElement('span')
    name.textContent = chapter.title
    stop.append(number, name)
    stop.onclick = () => {
      openStudySection(chapter.id)
      stops.closest('details').open = false
      document.getElementById('learnCard').focus()
    }
    stops.appendChild(stop)
  }
  const markActive = () => {
    for (const stop of stops.children) {
      if (stop.dataset.lesson === document.getElementById('chooseChapter').value) stop.setAttribute('aria-current','step')
      else stop.removeAttribute('aria-current')
    }
  }
  stops.closest('details').addEventListener('toggle', markActive)
  document.getElementById('journalEssay').onclick = () => switchTo(7)
})()
