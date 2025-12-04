const myPromise=new Promise((resolve,reject)=>{
    if(false)
    {
        resolve("Success")
    }
    else{
        reject("API failed");
    }
})
myPromise.then((result)=>console.log(result))
         .catch((error)=>console.log(error))