// api
const API = 'https://randomuser.me/api/?results=9'

const LoaderToggle = (toggle) => {
    if (toggle) {
        overlay.classList.remove('hidden')
    } else {
        overlay.classList.add('hidden')
    }
}



// for leader
const overlay = document.getElementById('overlay')



const getData = (resource) => {
    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest()
        request.addEventListener(`readystatechange`, () => {
            if (request.readyState < 4) {
                LoaderToggle(true)
            } else if (request.readyState == 4 && request.status == 200) {
                const data = JSON.parse(request.responseText)
                resolve(data.results);
                LoaderToggle(false)
            } else if (request.request == 4) {
                reject("error");
                LoaderToggle(false)
            }

        })
        request.open('GET', resource)
        request.send()
    })
}
const reload = () => {
    getData(API)
        .then((data) => {
           updateUI(data);
        }).catch((error) => {
            console.log(err);

        })
}
document.addEventListener(`DOMContentLoaded`, reload)