function namevalidation(){
    var name=document.getElementById("name").value
    var valid_name_regex = /^[a-zA-z]+$/

    if(name.match(valid_name_regex)){
        return true;
    }else{
        document.getElementById("name_error").style.visibility="visible"
        document.getElementById("name").style.borderColor="red"
        return false;
    }
}

function agevalidation(){
    var age=document.getElementById("age").value
    var valid_age_regex = /^[0-100]+$/

    if(age.match(valid_age_regex)){
        return true;
    }else{
        document.getElementById("age_error").style.visibility="visible"
        document.getElementById("age").style.borderColor="red"
        return false;
    }
}