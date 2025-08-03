gsap.from(".line h1",{
    y:150,//neeche se aae ga
    stagger:0.25, //ek ek krke aaega
    duration:0.6,
    delay:0.3
})
var h5timer=document.querySelector("#line1-part1 h5")
var grow =0
setInterval(function(){
    if(grow<100){
        h5timer.innerHTML=grow++
    }else{
        h5timer.innerHTML=grow
    }
},33)
var t1 = gsap.timeline()
t1.to("#loader",{
    opacity:0,
    duration:0.2,
    delay:4
})
