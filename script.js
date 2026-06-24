const ratingNumBtns = document.querySelectorAll('.rating-num-btn')
const ratingSelectedNum = document.getElementById('rating-selected-num')
const submitBtn = document.getElementById('submit-btn')
const ratingSection = document.getElementById('rating-section')
const thanksSection = document.getElementById('thanks-section')
const errorMessage = document.getElementById('error-message')
let ratingNum = ""

function updateSelectedBtn(target) {
    ratingNumBtns.forEach(item => {
        if (item === target) {
            item.classList.add('selected')
            item.setAttribute("aria-checked", "true")
        } else {
            item.classList.remove('selected')
            item.setAttribute("aria-checked", "false")
        }
    })
}

ratingNumBtns.forEach(item => {
    item.addEventListener('click', () => {
        ratingNum = item.value
        ratingSelectedNum.textContent = ratingNum
        errorMessage.textContent = ""
        updateSelectedBtn(item)
    })
})

submitBtn.addEventListener('click',() => {
    if (ratingNum === "") {
        errorMessage.textContent = "Please select a rating."
    } else {
        ratingSection.classList.add('hidden')
        thanksSection.classList.remove('hidden')
    }
})