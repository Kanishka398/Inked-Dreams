import express from 'express';

const app=express();
const port=3000;
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
const posts = [];


app.get("/",(req,res)=>{
  res.render("index.ejs",{ posts })
});
app.get("/create",(req,res)=>{
  res.render("create.ejs")
});
app.post("/create", (req, res) => {
    const { title, content } = req.body;

    posts.push({
        title: title,
        content: content
    });
    res.redirect("/"); // go back to homepage
});


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})