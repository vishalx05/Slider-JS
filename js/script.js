var idx=0;

const images=[
    'images/a.jpg',
    'images/b.jpg',
    'images/c.jpg',
    'images/d.jpg',
    'images/e.jpg'
]

const preview=document.getElementById('preview')
const counter=document.getElementById('counter')
    counter.innerHTML=`${idx+1}/${images.length}`

const next=()=>{
    if(idx<images.length-1){

        idx=idx+1;
        const path=images[idx]
        preview.style.backgroundImage=`url(${path})`;

    }else{
        idx=0;
        const path=images[idx]
        preview.style.backgroundImage=`url(${path})`;

    }
    counter.innerHTML=`${idx+1}/${images.length}`

}
const prev=()=>{
    if(idx>0){
        idx=idx-1;
        const path=images[idx];
        preview.style.backgroundImage=`url(${path})`
    }
    else{
        idx=images.length-1;
        const path=images[idx];
        preview.style.backgroundImage=`url(${path})`
    }
    counter.innerHTML=`${idx+1}/${images.length}`

}

setInterval(()=>{
    next()
},3000)