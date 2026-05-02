const books = document.querySelectorAll('.book')
const adv = document.querySelector('.adv')

//1
books[0].before(books[1])
books[0].after(books[4])
books[5].after(books[2])

//2
document.body.style.backgroundImage = 'url(./image/you-dont-know-js.jpg)'

//3
books[4].querySelector('a').textContent = 'Книга 3. this и Прототипы Объектов';

//4
adv.remove()

//5
const secondBookItem = books[0].querySelectorAll('li')
const fiveBookItem = books[5].querySelectorAll('li')

secondBookItem[1].after(secondBookItem[3])
secondBookItem[3].after(secondBookItem)
secondBookItem[6].after(secondBookItem[8])
secondBookItem[9].after(secondBookItem[2])


fiveBookItem[1].after(fiveBookItem[9])
fiveBookItem[9].after(fiveBookItem[3])
fiveBookItem[3].after(fiveBookItem[4])
fiveBookItem[2].after(fiveBookItem[6])
fiveBookItem[8].before(fiveBookItem[5])



//6
const newChapter = document.createElement('li')
newChapter.textContent = 'Глава 8: За пределами ES6'

books[2].querySelectorAll('li')[9].before(newChapter);





