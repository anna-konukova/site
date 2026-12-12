// № 4. Меняем фон при нажатии на кнопки.
const lightButton = document.getElementById('light-background')
const blueButton = document.getElementById('blue-background')

lightButton.addEventListener('click', () => {
  document.body.style.backgroundColor = '#faf6ef'
})

blueButton.addEventListener('click', () => {
  document.body.style.backgroundColor = '#e2eff7'
})

// № 6. Обновляем часы в заголовке вкладки каждую секунду.
const title = document.title

function updateClock() {
  const time = new Date().toLocaleTimeString('ru-RU')
  document.title = time + ' · ' + title
}

updateClock()
setInterval(updateClock, 1000)

// № 7. Выводим текущую дату во всплывающем окне.
const dateButton = document.getElementById('show-date')

dateButton.addEventListener('click', () => {
  alert(new Date().toLocaleDateString('ru-RU'))
})
