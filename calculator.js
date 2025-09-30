function bupush(value){
    document.getElementById('monitor').value += value;
}

function clean(){
    document.getElementById('monitor').value = '';
}

function keisan(){
    var value = document.getElementById('monitor').value;
    var a = new Function('return ' + value)();
    document.getElementById('monitor').value = a;


        var b = document.createElement("li");
        document.getElementById('history').appendChild(b);
        b.innerText = value + "=" + a;
        if(a == "1"){
            document.body.src = 'th.jpeg';
        }
}


