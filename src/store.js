import { createStore } from 'redux';
//initialState
const initialState = {
    user: {
        username: "Siddhi",
        balance: 25000,
    },
};

//action
export const addMoney = (amt) => ({
    type: 'addMoney',
    payload: amt,
});

//reducer
function reducer(state = initialState, action) {
    switch(action.type) {
        case 'addMoney':
        return{
            user : {
                
                balance: state.user.balance + action.payload,
            },
        };
        default:
            return state;
    }
}

const store = createStore(reducer);
export default store;
