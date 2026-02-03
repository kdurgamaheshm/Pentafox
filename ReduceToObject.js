//3 ReduceToObject

const orders=[
    {id:1,status:'pending'},
    {id:2,status:'shipped'},
    {id:3,status:'pending'},
    {id:4,status:'delivered'}
];
const result=orders.reduce((acc,order)=>{
    acc[order.status]=(acc[order.status]||0)+1;
    return acc;
},{});
console.log(result);