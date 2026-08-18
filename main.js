const dt = document.querySelector('.time');

setInterval(() => {
    const x = new XMLHttpRequest();
    x.open('GET', 'http://127.0.0.1:8000/time');
    x.onload = () => { if (x.status === 200) dt.innerHTML = x.responseText; };
    x.send();
}, 1000);