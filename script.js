const url = 'https://dog.ceo/api/breeds/image/random/5'
const btnLoader = document.querySelector('.btn-loader')
const container = document.querySelector('.bot-imgs')

btnLoader.addEventListener('click', async ()=>{
    container.innerHTML = 'Загрузка...'

    try {

        const res = await fetch(url)
        const data = await res.json()

        console.log(data)

        container.innerHTML = ''
        
        data.message.forEach(el => {
            const img = document.createElement('img')
            img.src = el
            img.style.width = '100px'
            img.style.height = '100px'
            img.style.margin = '10px'

            container.appendChild(img)
        });

    } catch (error) {
        console.log(new Error('ОБНАРУЖЕНА ОШИБКА!'))
        container.innerHTML = 'Попробуйте позже...'
    }
})

