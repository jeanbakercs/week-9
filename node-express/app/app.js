const express = require("express");
const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
res.send("Hello, welcome to my NodeJS application!");
});

app.listen(port, () => {
console.log(`myapp is listening on port ${port}!`);
})

app.get("/", (req, res) => {
 res.sendFile('index.html', (err)=>{
 if (err)
 console.log(err);
 });
 });

 app.get("/hello", (req, res) => {
 res.send("This is the request to Hello!");
 });

app.get("/hello/:name", (req, res) => {
    const routeParameter = req.params;
    const name = req.params.name;
    res.send(`Hello ${name}, welcome to my NodeJS application!`);
});

app.post("/contact", (req, res)=>{
    console.log(req.body);
    let name = req.body.name;
    let email = req.body.email;
    let message = req.body.message;
    res.json({name:name, email:email});
});

 



