import Vuex from "vuex";

const todoStore = new Vuex.Store({
    state: {
        todolist: [],
    },
    mutations: {
        updateTodo(state, todoList) {
            state.todoList = todoList;
        }
    },
});

export { todoStore };