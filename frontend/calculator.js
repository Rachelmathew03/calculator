function sum()
{
    const val1=document.getElementById("num1");
    const val2= document.getElementById("num2");
    //const ans=parseInt(val1.value) + parseInt(val2.value);
    //document.getElementById("result").innerHTML= ans;
  //http://localhost:3005/sum --- path parameter

    axios.get("http://localhost:3005/sum",{
        num1:parseInt(val1.value),
        num2:parseInt(val2.value)
    }).then(function(response){
        document.getElementById("result").innerHTML=response.data.answer;
    })
}
function sub()
{
    const val1=document.getElementById("num1");
    const val2= document.getElementById("num2");
    const ans = parseInt(val1.value) - parseInt(val2.value);
    document.getElementById("result").innerHTML= ans;
}
function mul()
{
    const val1=document.getElementById("num1");
    const val2= document.getElementById("num2");
    const ans = parseInt(val1.value) * parseInt(val2.value);
    document.getElementById("result").innerHTML= ans;
}
function div()
{
    const val1=document.getElementById("num1");
    const val2= document.getElementById("num2");
    const ans = parseInt(val1.value) / parseInt(val2.value);
    document.getElementById("result").innerHTML= ans;
}