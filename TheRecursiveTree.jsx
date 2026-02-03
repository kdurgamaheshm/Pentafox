//2 The Recursive Time
const comments=[
    {id:1,parentId:null,text:"Hello"},
    {id:2,parentId:1,text:"Hi there"},
    {id:3,parentId:1,text:"Greetings"},
    {id:4,parentId:2,text:"Welcome"},

]
function buildTree(list,parentId=null){
    return list
        .filter(item=>item.parentId===parentId)
        .map(item=>({
            ...item,
            children:buildTree(list,item.id)
        }))
}
console.log(buildTree(comments))