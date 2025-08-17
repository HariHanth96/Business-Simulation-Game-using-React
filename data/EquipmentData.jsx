import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase("bsa.db")

const demoData = [
    {
        name: 'Stove',
        items: [
            {
                name: 'Basic Stove',
                price: 10000,
                customer_rate: 15,
                required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
                required_staff_lvl_code: 1,
            },
            {
                name: 'Advanced Stove',
                price: 15000,
                customer_rate: 20,
                required_staff: '2 Chef, 2 Waiter, 1 Cleaner',
                required_staff_lvl_code: 2,
            },
            {
                name: 'Industrial Stove',
                price: 20000,
                customer_rate: 25,
                required_staff: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
                required_staff_lvl_code: 3,
            },
        ]
    },
    {
        name: 'Warming Tray',
        items: [
            {
                name: 'Steel Tray',
                price: 5000,
                customer_rate: 5,
                required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
                required_staff_lvl_code: 1,
            },
            {
                name: 'Thermo Tray',
                price: 7500,
                customer_rate: 8,
                required_staff: '2 Chef, 2 Waiter, 1 Cleaner',
                required_staff_lvl_code: 2,
            },
            {
                name: 'Heavy Warmer',
                price: 10000,
                customer_rate: 15,
                required_staff: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
                required_staff_lvl_code: 3,
            },
        ]
    },
    {
        name: 'Freezer',
        items: [
            {
                name: 'Chef Freezer',
                price: 20000,
                customer_rate: 25,
                required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
                required_staff_lvl_code: 1,
            },
            {
                name: 'Pro Freezer',
                price: 25000,
                customer_rate: 30,
                required_staff: '2 Chef, 2 Waiter, 1 Cleaner',
                required_staff_lvl_code: 2,
            },
            {
                name: 'Industrial Freezer',
                price: 30000,
                customer_rate: 35,
                required_staff: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
                required_staff_lvl_code: 3,
            },
        ]
    },
    {
        name: 'Serving and Storage',
        items: [
            {
                name: 'Display Counters',
                price: 10000,
                customer_rate: 25,
                required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
                required_staff_lvl_code: 1,
            },
            {
                name: 'Storage Racks',
                price: 15000,
                customer_rate: 30,
                required_staff: '2 Chef, 2 Waiter, 1 Cleaner',
                required_staff_lvl_code: 2,
            },
            {
                name: 'Serving Trays And Plates',
                price: 20000,
                customer_rate: 35,
                required_staff: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
                required_staff_lvl_code: 3,
            },
        ]
    },
    {
        name: 'Cleaning And Maintenance',
        items: [
            {
                name: 'Dish Washer',
                price: 5000,
                customer_rate: 25,
                required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
                required_staff_lvl_code: 1,
            },
            {
                name: 'Mop And Bucket Sets',
                price: 6000,
                customer_rate: 30,
                required_staff: '2 Chef, 2 Waiter, 1 Cleaner',
                required_staff_lvl_code: 2,
            },
            {
                name: 'Waste Disposal Units',
                price: 8000,
                customer_rate: 35,
                required_staff: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
                required_staff_lvl_code: 3,
            },
        ]
    },
    {
        name: 'Customer Interaction',
        items: [
            {
                name: 'Point of Sale (POS) System',
                price: 26000,
                customer_rate: 30,
                required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
                required_staff_lvl_code: 1,
            },
            {
                name: 'Digital Order Display Screens',
                price: 25000,
                customer_rate: 35,
                required_staff: '2 Chef, 2 Waiter, 1 Cleaner',
                required_staff_lvl_code: 2,
            },
            {
                name: 'Beverage Dispensers (coffee machnines, soda dispensers',
                price: 30000,
                customer_rate: 40,
                required_staff: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
                required_staff_lvl_code: 3,
            },
        ]
    },
    {
        name: 'Optional Specially Equipment',
        items: [
            {
                name: 'Pizza Ovens',
                price: 10000,
                customer_rate: 25,
                required_staff: '1 Chef, 1 Waiter, 1 Cleaner',
                required_staff_lvl_code: 1,
            },
            {
                name: 'Sushi Rolling Machines',
                price: 15000,
                customer_rate: 30,
                required_staff: '2 Chef, 2 Waiter, 1 Cleaner',
                required_staff_lvl_code: 2,
            },
            {
                name: 'Ice Cream Makers',
                price: 18000,
                customer_rate: 35,
                required_staff: '3 Chef, 4 Waiter, 2 Cleaner, 1 Manager',
                required_staff_lvl_code: 3,
            },
        ]
    },
]

const createTable = () => {
    try {
        db.transaction(function (tx) {
            tx.executeSql(
                `CREATE TABLE IF NOT EXISTS Equipments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT
                );`,
                [],
                (tx, results) => {
                    console.log('Table created successfully! ', results);
                },
                (error) => {
                    console.log('Error creating table:', error);
                }
            );
            tx.executeSql(
                `CREATE TABLE IF NOT EXISTS EquipmentItems (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                equipment_id INTEGER,
                name TEXT,
                price INTEGER,
                customer_rate INTEGER DEFAULT 0,
                is_buy INTEGER NOT NULL DEFAULT 0,
                qty INTEGER NOT NULL DEFAULT 0,
                required_staff_lvl_code INTEGER,
                required_staff TEXT,
                FOREIGN KEY (equipment_id) REFERENCES Equipments (id)
            );`,
                [],
                (tx, results) => {
                    console.log('Table ree]ad successfully! ', results);
                },
                (error) => {
                    console.log('Error creating table:', error);
                }
            );
        });
    } catch {
        console.log("createTable Error ")
    }
}

const insertData = () => {
    db.transaction(tx => {
        demoData.forEach(equipment => {
            tx.executeSql(
                'INSERT OR IGNORE INTO Equipments (name) VALUES (?);',
                [equipment.name],
                (_, result) => {
                    const equipmentId = result.insertId || result.rows._array[0].id;

                    equipment.items.forEach(item => {
                        tx.executeSql(
                            'INSERT INTO EquipmentItems (equipment_id, name, price, customer_rate, required_staff_lvl_code, required_staff) VALUES (?, ?, ?, ?, ?, ?);',
                            [equipmentId, item.name, item.price, item.customer_rate, item.required_staff_lvl_code, item.required_staff]
                        );
                    });
                }
            );
        });
    });
}
const loadEquipmentData = () => {
    createTable()
    insertData()
}

export default loadEquipmentData