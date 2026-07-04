const fs = require('fs');
//   const http= require('http')

fs.writeFile('inside.txt','mere hai file',function(err){
    if(err){console.log(err.message)}
    else(console.log("done"))
})

    
fs.appendFile("./copy/inside.txt", "tera hai ",function(err){
    if(err){console.log(err.message)}
    else{console.log("add text")}
})

// fs.readFile()
fs.copyFile(
  "./copy/inside.txt",
  "./backend work/inside.txt",
  function(err){
    if(err){
      console.log(err.message);
    }else{
      console.log("done");
    }
  }
)
// fs.unlink()
// fs.mkdir()



//  const  server=http.createServer(function(req,res){
//     res.send("done")
// })

// server.listen(3000,function(){
//     console.log("console ggg")
// })