function printNames(){
    document.write("John")
    document.write("<br>")
    setTimeout(function(){document.write("Ana")},3000)
    document.write("Artan")
}

printNames()

var colors=["red","blue","green","pink"]

function changeColors(){
    document.querySelector('body').style.background = colors[Math.floor(Math.random()* colors.length)]
}

var names=["Hanry","Bendi","Rotari","Inarda"]

function changeNames(){
    document.querySelector('p').innerHTML = names[Math.floor(Math.random()* names.length)]
}

setInterval(changeNames(),1000)
setInterval(changeColors(),1000)

var circle=document.getElementById("circle")

function showCircle(){
    circle.style.display="block"
}

circle.onclick(function(){
    circle.style.display="none"
})