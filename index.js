const express = require('express')
const app=express()
app.use(express.json())
app.get('/items', (request, response) => {
    const items = [
        {id:1,title:"Iphone 16 Pro",
            description:"Apple company phone",
        price:70000},
        {id:2,title:"Samsung Galaxy S23",
            description:"Samsung company phone",
        price:90000},
    ]
    response.json({
        status:200,
        message:"Items fetched successfully",
        data:items
    })
})

    app.get('items/details', (request, response) => {
    const itemID = request.query.itemID 
    
    const item =items.filter((item)=> item.id == itemID)
   if(item.length >0){
     response.json({ 
        status:200,
        message:"Items details fetched successfully",
        data:item
   })
   }
   else{
    response.json({
        status:404,
        message:"Item not found",
     })
   }
   
})
    app.get('/discounts', (request, response) => {
    const discounts = [
        {id:1,discount:10,description:"10% off on all electronics"},
        {id:2,discount:15,description:"15% off on selected items"},
    ]
    response.json({
        status:200,
        message:"Discounts fetched successfully",
        data:discounts
    })
})
    app.get('/categories', (request, response) => {
        response.json({
            status:200,
            message:"Categories fetched successfully",
            data:categories
        })
    })

const categories = [
    {id:1,name:"Electronics"},
    {id:2,name:"Fashion"},
    {id:3,name:"Home Appliances"},
] 

app.post('/address',(request,response)=>{
    const name= request.body.name;                  
    const addr = request.body.addr;
    const pincode =request.body.pincode;
    const city =request.body.city
    const state =request.body.state;
    const country =request.body.country;

    address={
        name:name,
        addr:addr,
        pincode:pincode,
        city:city,
        state:state,
        country:country
    }
    response.send('Updated address sucessfully ')
})

app.delete('/address',(request,response)=>{
    address ={}
    response.send('Deleted sucessfully')
})

app.post('/payment',(request,response)=>{
    const pay= request.body.pay;

    payment={
        pay:pay,
    }
    response.json(payment)

})
    app.listen(3000);
    console.log('Server started')