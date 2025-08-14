const express= require("express");
 const app=express();
 const cors = require("cors");
app.use(cors());

 app.use(express.json());
app.use(express.static("public"));
const randomNum = Math.floor(Math.random() * 100);  
const pets=[
        {id:"1", name:"Bullet",type:"dog",breed:"LABRADOR RETRIEVER",age:1.5,funfact:" Very friendly with people",image:"download (2).jpg"},
        {id:"2",name:"Tom",type:"cat",breed:"DOMESTIC SHORTHAIR",age:2 ,funfact:" Cute and Silent",image:"images.jpg"},
        {id:"3",name:"Red",type:"bird",breed:"PARAKEET",age:2 ,funfact:"Immitates sounds and words",image:"download (1).jpg"},
        {id:"4",name:"Rocky",type:"dog",breed:"LABRADOR RETRIEVER",age:4.5,funfact:"Very active and friendly with people",image:"download.jpg"},

    ]

 app.get('/pets',(request,response)=>{
   const pets=[
        {id:"1", name:"Bullet",type:"dog",image:"download (2).jpg"},
        {id:"2",name:"Tom",type:"cat",image:"images.jpg"},
        {id:"3",name:"Red",type:"bird",image:"download (1).jpg"},
        {id:"4",name:"Rocky",type:"dog",image:"download.jpg"},]

    response.json(pets)
 })
app.get("/pets/details", (req, res) => {
    const petId = req.query.id; 
    const pet = pets.filter(p => p.id === petId);

    if (pet.length>0) {
        res.json(pet);
    } else {
        res.status(404).json({
            status: 404,
            message: "Pet not found",
        });
    }
});
app.post("/pets/details/adoption",(req,res)=>{
   const petid=req.query.id;
   const name= req.body.name;
   const email=req.body.email;
   const reason=req.body.reason;
   adoption ={
       petid:petid,
      name:name,
      email:email,
      reason:reason,


   }
   const mes = {
      "adoption_id": randomNum,
  "status": "pendding_review",
"message":"adoption succesful"
   }

   res.json(mes);

})

    
 app.listen(3000);
    console.log("server started") 