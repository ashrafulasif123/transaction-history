const accordionButtons = document.querySelectorAll('.button-option')
accordionButtons.forEach(accordionButton =>{
    accordionButton.addEventListener('click', function(){
        const targetDiv = document.getElementById(accordionButton.dataset.target)
        accordionButtons.forEach(btn =>{
            const div = document.getElementById(btn.dataset.target)
            if(btn !== accordionButton){
                div.classList.add('hidden')
                btn.classList.remove('bg-red-500')
                btn.classList.remove('text-white')
            }
        })
        targetDiv.classList.remove('hidden')
        accordionButton.classList.add('bg-red-500')
        accordionButton.classList.add('text-white')
    })
})
