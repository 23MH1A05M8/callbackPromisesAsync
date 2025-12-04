function getUserDetails(id,getUserSubjects){
    console.log("Gettiing user details by user id",id);
    getUserSubjects({userRoll:"678"})
}
function getUserSubjects(userRoll,getUserMarks){
    console.log("get user subjects by user roll no",userRoll);
    getUserMarks({subId:"t-1"});
}
function getUserMarks(subId){
    console.log("getting sub marks bythe subid",subId);
}
// getUserDetails("123",function(userRoll)
// {
//     getUserSubjects(userRoll,function(subId){
//         getUserMarks(subId);
//     })
// })

getUserDetails("123",(userRoll)=>{
    getUserSubjects(userRoll,(subId)=>{
        getUserMarks(subId)
    })
})