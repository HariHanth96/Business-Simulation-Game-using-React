import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase("bsa.db")

const demoData = [
    {
        name: 'Bill Boards And Posters',
        price: 5000,
        type: 'marketing',
        customer_rate: 100,
        required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
        required_staff_lvl_code: 1,
    },
    {
        name: 'Social Media Integration',
        price: 10000,
        type: 'marketing',
        customer_rate: 200,
        required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
        required_staff_lvl_code: 1,
    },
    {
        name: 'Radio And TV Ads',
        price: 15000,
        type: 'marketing',
        customer_rate: 300,
        required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
        required_staff_lvl_code: 1,
    },
]


const createTable = () => {
    try {
        db.transaction(function (tx) {
            tx.executeSql(
                `CREATE TABLE IF NOT EXISTS marketing (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                type TEXT,
                price INTEGER NOT NULL DEFAULT 0,
                is_buy INTEGER NOT NULL DEFAULT 0,
                customer_rate INTEGER NOT NULL DEFAULT 0,
                required_staff_lvl_code INTEGER,
                required_staff TEXT,
                marketing_end_month INTEGER NOT NULL DEFAULT 0
                );`,
                [],
                (tx, results) => {
                    console.log('Marketing Table created successfully!', results);
                },
                (error) => {
                    console.log('Error creating table:', error);
                }
            )
        })

    } catch {
        console.log("createTable Market Error ")
    }
}

const insertMarket = () => {
    try {
        db.transaction(tx => {
            demoData.forEach((marketing) => {
                tx.executeSql(
                    'INSERT INTO marketing (name, price, type, customer_rate, required_staff_lvl_code, required_staff) VALUES (?, ?, ?, ?, ?, ?);',
                    [marketing.name, marketing.price, marketing.type, marketing.customer_rate, marketing.required_staff_lvl_code, marketing.required_staff],
                    (_, result) => {
                        console.log('Marketing Inserted successfully', result);
                    },
                    (_, error) => {
                        console.log('Error inserting marketing data: ', error);
                    }
                );
            })
        });
    }
    catch {
        console.log("insertLoan Error ")
    }
};

const loadMarketingData = () => {
    createTable()
    insertMarket()
}

export default loadMarketingData