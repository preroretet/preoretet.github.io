let body = document.querySelector('.bbb')
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function gen(){
    for(let i = 0; i<20; i++){
        if(i==10){
            body.innerHTML+='<h1 class="'+'s'+i+'">❤</h1>'
        } else{
            body.innerHTML+='<h1 class="'+'s'+i+'">I love You</h1>'
        }
        
        await delay(100)
    }
}


gen() 






