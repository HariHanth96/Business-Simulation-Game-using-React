import { createSlice } from "@reduxjs/toolkit";
import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase("bsa.db")

const userSlice = createSlice({
    name: 'user',
    initialState: {
        balance: 0.0,
        month: 0,
    },
    reducers: {
        updateBalance: (state, action) => {

            state.balance = action.payload.price
            if (action.payload.updateBalanceDB) {
                try {
                    db.transaction((tx) => {
                        tx.executeSql(
                            'UPDATE Users SET balance = ? WHERE active = ?;',
                            [action.payload.price, 1],
                            (tx, results) => {
                                const len = results.rows.length;
                            },
                        )
                    })
                } catch {
                    console.log(" updateBalance Error")
                }
            }
        },

        updateMonth: (state, action) => {
            if (0 <= action.payload.month) {
                state.month = action.payload.month
            } else {
                state.month += 1;
            }
            let updatedMonthValue = state.month

            if (action.payload.updateMonthDB) {
                try {
                    db.transaction((tx) => {
                        tx.executeSql(
                            'UPDATE Users SET month = ? WHERE active = ?;',
                            [updatedMonthValue, 1],
                            (tx, results) => {
                                const len = results.rows.length;
                            },
                            (error) => {
                                console.log('Error update month:', error);
                            }
                        )
                    })
                } catch {
                    console.log("updateMonth Error")
                }
            }
        }
    }
})

export const { updateBalance, updateMonth } = userSlice.actions
export default userSlice.reducer 