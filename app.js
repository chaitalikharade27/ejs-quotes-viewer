
const express=require("express");
const app=express();

const port=8080;

app.set("view engine","ejs");

app.get("/", async(req,res)=>{
    try{
     const response= await fetch('https://zenquotes.io/api/random');
                // const response= await fetch('https://api.quotable.io/random');

                if(!response.ok){
                    throw new error(`HTTP error!Status ${response.status}`);
                }
        const data=await response.json();
        //console.log(data);
        const quote=data[0].q;
        const author=data[0].a;
        
        res.render('index.ejs',{quote,author});
    }
    catch(error){
        console.error("fetch failed",error);
        res.render('index.ejs',{
            quote:"Oops!! Couldn't fetch a Quote.",
            author:"Try Again later!!"
        });
    }
});

app.listen(port,(req,res)=>{
    console.log(`port ${port} is listening....`)
});