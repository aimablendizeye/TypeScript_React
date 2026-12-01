


export default function ExpenseTracker () {

    

    return (
        <div className="flex flex-col "> 

            <div>
                    <input type="text" placeholder="transaction name" />
                    <button>add transaction</button>
            </div>
           
             <input type="number" placeholder="amount" />
             <input type="text" placeholder="transaction type" />
           
        </div>
    )
}