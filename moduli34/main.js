// function printNames(){
//     document.write("John")
//     document.write("<br>")
//     setTimeout(function(){document.write("Ana")},3000)
//     document.write("Artan")
// }

// printNames()

// var colors=["red","blue","green","pink"]

// function changeColors(){
//     document.querySelector('body').style.background = colors[Math.floor(Math.random()* colors.length)]
// }

// var names=["Hanry","Bendi","Rotari","Inarda"]

// function changeNames(){
//     document.querySelector('p').innerHTML = names[Math.floor(Math.random()* names.length)]
// }

// setInterval(changeNames(),1000)
// setInterval(changeColors(),1000)


var circle=document.getElementById("circle")
var showTime= document.getElementById("time")
var timeSet=new Date().getDate()


function showCircle(){
    circle.style.display="block"
    circle.style.top=Math.random()*500 + 'px'
    circle.style.left=Math.random()*900 + 'px'
    circle.style.backgroundColor=randomColor()
    timeSet=new Date().getDate()
}

circle.onclick=function(){
    circle.style.display="none"
    setTimeout(showCircle,1000)
    var timeEnd=new Date().getDate()
    var time=(timeEnd-timeStart)/1000
    showTime.innerHTML=time+'s'
}

function randomColor(){
    var s='0123456789ABCDEF'
    var colors="#"
    for(i=0;i<6;i++){
        colors = colors+s[Math.floor(Math.random()*16)]
    }
    return colors
}





