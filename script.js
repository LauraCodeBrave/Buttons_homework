function message(){
    x=prompt("What is your name?");
    document.getElementById('the_message').innerHTML="Hello "+x+",this is your message";
        alert("welcome "+x+" I hope you have a nice day");
}

function changeBox(){
    var box =
       document.getElementById("box");
       box.style.backgroundColor="red";
       box.style.color="black";
       box.style.borderRadius="20px";
       box.innerHTML="Color Changed!";
}
function resetAll(){
     document.getElementById("the_message").innerHTML="Click the button to start.";
     var box =
       document.getElementById("box");
       box.style.backgroundColor=" #19bef5";
       box.style.color="#03045e";
       box.style.borderRadius="20px";
       box.innerHTML="Box";
}