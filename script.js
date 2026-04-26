const back = document.querySelector('#back');
const next = document.querySelector('#next');

const photos = ['https://images.unsplash.com/photo-1580752300969-1ceaaa1f3039?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D','https://images.unsplash.com/photo-1620439032894-e97858a0bc11?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=956&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'https://plus.unsplash.com/premium_photo-1674309438579-587b58d8486e?q=80&w=425&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'];
let i = 0;

next.addEventListener('click', () => {
    i++;
    if(i > photos.length -1) {
        i = 0
    }
    document.querySelector('#pictures').src = photos [i];
})

back.addEventListener('click', () => {
    i--;
    if(i < 0) {
        i = photos.length -1;
    }
    document.querySelector('#pictures').src = photos [i];
})