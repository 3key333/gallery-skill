const url = 'https://dog.ceo/api/breeds/image/random/5'
const btnLoader = document.querySelector('.btn-loader')
const container = document.querySelector('.bot-imgs')

btnLoader.addEventListener('click', async ()=>{
    container.innerHTML = 'Загрузка...'
    try{
    const res = await fetch(url)
    const data = await res.json()

    container.innerHTML = ''

    console.log(data)

    data.message.forEach(el => {
        const img = document.createElement('img')

        img.src = el
        img.style.width = '100px'
        img.style.heigth = '100px'
        img.style.margin = '10px'
        container.appendChild(img)
    });
    }catch{
        console.log(new Error('Возникла ошибка!'))
        container.innerHTML = 'Попробуйте позже'
    }
})

