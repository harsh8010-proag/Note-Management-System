 
 const connectToDb=require('./config/database')
 const app=require('./src/app')


 connectToDb()
  
app.listen('4000',()=>{
    console.log('server running on port 4000');
})