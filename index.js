function greet(){
    let name = document.getElementById("name").value;
    document.getElementById("msg").innerHTML = "Hello " + name;
}

function color(box,c){
    box.style.background = c;
}