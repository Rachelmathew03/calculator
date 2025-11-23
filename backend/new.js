const express=require('express');
const cors=require('cors')
const app=express()

app.use(express.json());
app.use(cors());

/*path parameters=>localhost:3000/sum/1/2
app.get('/sum/:',function(req,res){
var num1=req.params.num1;
var num2=req.params.num2;
res.send({
    answer:parseInt(num1)+ parseInt(num2)
})
})*/


//query parameters=>localhost:3000/sum?num1=1&num2=2
app.get('/sum',function(req,res){
    var num1=req.query.num1;
    var num2=req.query.num2;
    res.send({
        answer:parseInt(num1)+ parseInt(num2)
    })
    })

/*app.post('/sum',function(req,res)
{
    var body=req.body;
    console.log(body)
    res.send({
        answer : body.num1+body.num2
    })
})

app.post('/sub',function(req,res)
{
    var body=req.body;
    console.log(body)
    res.send({
        answer : body.num1-body.num2
    })
})
app.post('/mul',function(req,res)
{
    var body=req.body;
    console.log(body)
    res.send({
        answer : body.num1*body.num2
    })
})
app.post('/div',function(req,res)
{
    var body=req.body;
    console.log(body)
    if(body.num2==0)
    {
        res.send({
            answer:"error"
        })
    }
    else
    {
        res.send({
            answer : body.num1/body.num2
        })
    }
})*/
app.listen(3005)