function validation() {
    var x = document.forms["log"]["main"].value;
    var y = document.forms["log"]["mains"].value;
if (x===""||y==="") {
    alert("fill all the fields")
    
}
    else if (y.length<10||y.length>10) {
        alert("password should be strong at least 10 characters")

    }
    else if (isNaN(y)){
        alert("only numbers are allowed");
    }
   else{alert("successfuly")}

}