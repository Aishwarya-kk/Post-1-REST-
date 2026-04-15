const express=require("express");
const app=express();
const port=8080;
const path=require("path");

app.use(express.urlencoded({extended:true}));
app.set("view engine" ,"ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts=[
    {
        id:1,
        user:"Aishwarya",
        email:"aishu67@gmail.com",
        focus:"I love coding",
    },
    {
        id:2,
        user:"kiran",
        email:"kirans4@gmail.com",
        focus:"I love Driving",
    },
    {
        id:3,
        user:"Keer",
        email:"keertha3@gmail.com",
        focus:"I love eating",
    }
]

app.listen(port,()=>{
    console.log(`port ${port } is working`);
});

app.get("/",(req,res)=>{
    res.send("working");
});

app.get("/posts",(req,res)=>{
    res.render("post.ejs",{posts});
});


app.get("/posts/new",(req,res)=>{
res.render("new.ejs");
})

app.post("/posts/new",(req,res)=>{
   let{user,email,focus}=req.body;
   posts.push({user,email,focus});
   console.log(req.body);
    res.redirect("/posts");
});

app.get("/posts/:id",(req,res)=>{
    // let{id}=req.params;
    // let post=posts.find((p)=> id===p.id);
    // console.log(post);
    res.render("id.ej",);
})