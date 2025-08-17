import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase("bsa.db")

const demoData = [
    {
        name: 'Swift Funds Finance',
        price: 10000,
        type: 'loan',
        roi: 8,
    },
    {
        name: 'Iron Clad Captial',
        price: 40000,
        type: 'loan',
        roi: 8,
    },
    {
        name: 'Golden Bridge Loans',
        price: 50000,
        type: 'loan',
        roi: 8,
    },
]


const createTable = () => {
    try{
        db.transaction(function (tx) {
            tx.executeSql(
                `CREATE TABLE IF NOT EXISTS loan (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                type TEXT,
                roi INTEGER NOT NULL DEFAULT 0,
                price INTEGER NOT NULL DEFAULT 0,
                is_buy INTEGER NOT NULL DEFAULT 0,
                emi_month INTEGER NOT NULL DEFAULT 0,
                emi_price FLOAT NOT NULL DEFAULT 0.0,
                emi_current_month INTEGER NOT NULL DEFAULT 0
                );`,
                [],
                (tx, results) => {
                    console.log('Table  Loan created successfully! ', results);
                },
                (error) => {
                    console.log('Error creating table Loan:', error);
                }
            )
        })

    }catch{
        console.log("createTable Loan Error ")
    }
}

const insertLoan = () => {
    try{
        db.transaction(tx => {
            demoData.forEach((loan) => {
                tx.executeSql(
                    'INSERT INTO loan (name, price, type, roi) VALUES (?, ?, ?, ?);',
                    [loan.name, loan.price, loan.type, loan.roi],
                    (_, result) => {
                        console.log('Inserted successfully', result);
                    },
                    (_, error) => {
                        console.log('Error inserting data: ', error);
                    }
                );
            })
        });
    }
    catch{
        console.log("insertLoan Error ")
    }
};

const loadLoanData = () => {
    createTable()
    insertLoan()
}

export default loadLoanData