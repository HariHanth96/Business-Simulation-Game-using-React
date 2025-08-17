import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase("bsa.db")

const demoData = [
    {
        name: '1 Chef, 1 Waiter, 1 Cleaner',
        price: 5000,
        lvl_code:1,
        required_space: 'Minimum Small Space',
        min_buidling_lvl_code: 1,
        customer_rate: 25
    },
    {
        name: '2 Chef, 2 Waiter, 1 Cleaner',
        price: 10000,
        lvl_code:2,
        required_space: 'Minimum Medium Space',
        min_buidling_lvl_code: 2,
        customer_rate: 50
    },
    {
        name: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
        price: 15000,
        lvl_code:3,
        required_space: 'Minimum Large Space',
        min_buidling_lvl_code: 3,
        customer_rate: 100
    },
]

const loadStaffData = () => {
    try {
        db.transaction(function (tx) {
            tx.executeSql(
                `CREATE TABLE IF NOT EXISTS staff (
                id INTEGER PRIMARY KEY AUTOINCREMENT, 
                name TEXT, 
                price FLOAT, 
                customer_rate INTEGER NOT NULL DEFAULT 0, 
                lvl_code INTEGER, 
                required_space TEXT, 
                min_buidling_lvl_code INTEGER NOT NULL DEFAULT 0, 
                is_buy INTEGER NOT NULL DEFAULT 0);`,
                [],
                (tx, results) => {
                    console.log('Table created successfully! ', results);
                },
                (error) => {
                    console.log('Error creating table:', error);
                }
            );

            demoData.forEach((staff) => {
                tx.executeSql(
                    'INSERT INTO staff (name, price, lvl_code, customer_rate, min_buidling_lvl_code, required_space) VALUES (?, ?, ?, ?, ?, ?);',
                    [staff.name, staff.price, staff.lvl_code, staff.customer_rate, staff.min_buidling_lvl_code, staff.required_space],
                    (tx, results) => {
                        console.log('Data inserted successfully! ', results);
                    },
                    (error) => {
                        console.log('Error inserting data:', error);
                    }
                );
            });
        });
    } catch {
        console.log("loadStaffData Error ")
    }
}

export default loadStaffData
