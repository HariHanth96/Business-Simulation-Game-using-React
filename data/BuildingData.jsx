import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase("bsa.db")

const demoData = [
    {
        name: 'Small space in a local area',
        buildingImg: require("../assets/building1.jpeg"),
        price: 5000,
        level_code: 1
    },
    {
        name: 'Medium space in a busy area',
        buildingImg: require("../assets/building2.jpg"),
        price: 10000,
        level_code: 2
    },
    {
        name: 'Large space in a prime area',
        buildingImg: require("../assets/building3.jpg"),
        price: 15000,
        level_code: 3
    },
]

const loadBuildingData = () => {
    try {
        db.transaction(function (tx) {
            tx.executeSql(
                'CREATE TABLE IF NOT EXISTS buildings (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, description TEXT, price FLOAT, image TEXT, level_code INTEGER NOT NULL DEFAULT 0, is_buy INTEGER NOT NULL DEFAULT 0);',
                [],
                (tx, results) => {
                    console.log('Table created successfully!', results);
                },
                (error) => {
                    console.log('Error creating table:', error);
                }
            );

            demoData.forEach((building) => {
                tx.executeSql(
                    'INSERT INTO buildings (name, image, price, level_code) VALUES (?, ?, ?, ?);',
                    [building.name, building.buildingImg, building.price, building.level_code],
                    (tx, results) => {
                        console.log('Data inserted successfully!', results);
                    },
                    (error) => {
                        console.log('Error inserting data:', error);
                    }
                );
            });
        });
    } catch {
        console.log("loadingBuildindData Error ")
    }
}


export default loadBuildingData