const express = require('express')
const app = express()

app.use(express.json())

app.get('/cs',(request,response)=>{
      var faculties=request.query.faculties;
      response.json( {message:"Computer Science",
           faculties:faculties,
       });
   
})

app.get('/aiml',(request,response)=>{
     response.json( {message:"Artificial Intelligence" });
})

app.get('/is',(request,response)=>{
     response.json( {message:"Information Science",
        message:"Faculties"
     });
     
})

app.listen(500,()=> {
    console.log('Server Started')

})