

const transaction =[
    {id:1 , type:'deposit',amount:100 , timeStamp: '2024-01-03'},
     {id:2 , type:'withdrawal',amount:150 , timeStamp: '2024-01-01'},
      {id:3 , type:'deposit',amount:50 , timeStamp: '2024-01-02'},
]

function  processTransaction( tx ) {
    const sorted = tx.map(t=> ({...t, time:new Date (t.timeStamp).getTime()}))
    .sort((a,b)=> a.time-b.time);



    let balance = 0;
    const history= [];
    const reject = [];



    for (const t of sorted){
        if (t.type === 'deposit'){
             balance = t.amount;
        history.push({...t , balanceAfter:balance})
        }else {
            if (balance >= t.amount){
                balance -= t.amount;
                 history.push({...t , balanceAfter:balance})
            }else{
                 reject.push({...t , reason:" you don`t have enough credt"})

            }
        }
           
    }
    return {finalBalance : balance, history, reject}
    
}
const result= processTransaction(transaction)
console.log(result);
