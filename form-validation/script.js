function data(){
    var name = document.getElementById("n").value;
    var a = document.getElementById("n1").value;
    var b = document.getElementById("n2").value;
    var c = document.getElementById("n3").value;
    var d = document.getElementById("n4").value;

    if(name==""||a==""||b==""||c==""||d==""){
        alert("all fields are required")
        return false;
    }else if(b.length!=11){
        alert("number should be 11 digits")
        return false;
    }
    else if(isNaN(b)){
        alert("only numbers are allowed")
        return false;
    }
    else if(c!=d){
        alert("password must be same")
        return false;
    }
    else{
        return true;
    }
}