<template>
    <div class="app">
       <Popup 
        v-if="showPopup" 
        :mode="this.mode" 
        :toggleFunc="this.toggleShowPopup" 
        :addTodo="this.addTodoList" 
        :todoObject="this.todoObject" 
        :updateTodo="this.editTodoList"
       />
        <div class="flex-left">
            <h1 class="title">Todo Dashboard</h1>
            <p class="subtitle">Simple task management</p>
        </div>
        <div>
            <button @click="this.addTodoPopup" class="add-btn">+ Add Todo</button>
        </div>
    </div>

    <div class="stats">
        <div class="card">
            <p>Total</p>
            <h2>{{ todoStore.state.todolist.length }}</h2>
        </div>
        <div class="card">
            <p>Overdue</p>
            <h2>{{ this.checkNumberOverdue() }}</h2>
        </div>
    </div>

    <div class="topbar">
        <input v-model="searchInput" type="text" placeholder="Search todos..." class="search"/>
    </div>

    <div v-for="todolist in todoStore.state.todolist">
        <div v-if="todolist.name.includes(searchInput)">
            <div :class="todolist.done ? 'todo done' : this.isNotOverduefunc(todolist.date_time) ? 'todo' : 'todo overdue'">

                <div class="todo-left">
                    <h3></h3>
                    <p class="date">{{ this.formatDate(todolist.date_time) }}</p>
                    <p class="desc">{{( todolist.name )}}</p>
                </div>
                <div class="todo-right">
                 <button @click="() => this.editTodoPopup(todolist)" class="edit">✓</button>
                 <button @click="() => this.deleteTodo(todolist.id)" class="delete">×</button>
                </div>
            </div>
        </div>
    </div>
</template>


<script>
    import Popup from './components/Popup.vue';
    import { getTodoList, insertTodoList, updateTodoList, deleteTodoList } from './apis/backend-api';
    import { todoStore } from './store/todo-store';
    export default {
        name: "App",
        components: {
 	      Popup  // Popupコンポーネントを登録
        },
        methods: {
            isNotOverduefunc(dueDateStr) {
                const now = new Date();
                const dueDate = new Date(dueDateStr.replace(/-/g, "/"));
                return now <= dueDate;
            },
            formatDate(dateStr) {
                const date = new Date(dateStr.replace(/-/g, "/"));
                const options = {
                    month: "short", // "Aug"
                    day: "2-digit", // "22"
                    hour: "numeric", // "12"
                    minute: "2-digit", // "00"
                    hour12: true
                };
                return date.toLocaleString("en-US", options);
            },
            checkNumberOverdue() {
                let overdue = 0
                todoStore.state.todolist.forEach(todo => {
                    if(!this.isNotOverduefunc(todo.date_time)) {
                        overdue++
                    }
                })
                return overdue
            },
            toggleShowPopup() {
 	       this.showPopup = !this.showPopup
        },
        convertDateToString(dateData) {
             const date = new Date(dateData);
             const day = String(date.getDate()).padStart(2, '0');
             const month = String(date.getMonth() + 1).padStart(2, '0'); 
             const year = date.getFullYear();
             const hours = String(date.getHours()).padStart(2, '0');
             const minutes = String(date.getMinutes()).padStart(2, '0');
             const formatted = `${year}/${month}/${day} ${hours}:${minutes}:00`;
             return formatted
    },
        async addTodoList(todoAdd) {
 	       todoAdd.date_time =    this.convertDateToString(todoAdd.date_time)
 	       await insertTodoList(todoAdd)
 	       const resp = await getTodoList()
 	       todoStore.commit("updateTodo", resp.value)
        },
        async editTodoList(todoEdit) {
 	       todoEdit.date_time =    
 	       this.convertDateToString(todoEdit.date_time)
 	       await updateTodoList(todoEdit)
 	       const resp = await getTodoList()
 	       todoStore.commit("updateTodo", resp.value)
        },
        addTodoPopup() {
 	       this.mode = "add"
 	       this.toggleShowPopup()
        },
        editTodoPopup(todo) {
 	       this.mode = "edit"
 	       this.todoObject = todo
 	       this.toggleShowPopup()
        },
         async deleteTodo(id){
 	       await deleteTodoList(id)
 	       const resp = await getTodoList()
 	       todoStore.commit("updateTodo", resp.value)
         }
    },

        async mounted() {
 	   const resp = await getTodoList()
 	   todoStore.commit("updateTodo", resp.value)
    },

        data() {
 	   return {
     	 todoStore,
     	   searchInput: "",
     	   showPopup: false, // ポップアップ表示/非表示用の新しいデータ
     	   mode: "", // 'add'または'edit'モード用の新しいデータ
     	   todoObject: { 
              name: "",
         	   date_time: ""
            }
        }
     }
    }
</script>



<style scoped>
body {
    background: #f9fafb;
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
}
.app {
    max-width: 800px;
    margin: auto;
    padding: 20px;
}
.title {
    font-size: 24px;
    font-weight: bold;
}
.subtitle {
    color: #666;
    margin-bottom: 20px;
}
.stats {
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
}
.card {
    flex: 1;
    background: #F9FAFC;
    border-radius: 10px;
    padding: 15px;
    text-align: center;
    box-shadow: 0 2px 4px rgba(0,0,0,0.3);
}
.card p {
    margin: 0;
    color: #555;
}
.card h2 {
    margin-top: 8px;
    font-size: 20px;
}
.topbar {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
}
.search {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
}
.add-btn {
    background: #2563eb;
    color: white;
    border: none;
    padding: 8px 14px;
    border-radius: 6px;
    margin-left: 10px;
    cursor: pointer;
}
.todo {
    display: flex;
    justify-content: space-between;
    background: #F9FAFC;
    border: 1px solid #ddd;
    border-radius: 10px;
    padding: 15px;
    margin-bottom: 10px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.todo.overdue {
    border: 1px solid orange;
}
.todo.done {
    border: 1px solid green;
}
.todo-left h3 {
    margin: 0;
    font-size: 16px;
    font-weight: bold;
}
.todo-left .id {
    font-size: 12px;
    color: #666;
}
.todo-left .date {
    font-size: 12px;
    color: #e63946;
}
.todo-left .desc {
    font-size: 14px;
    color: #444;
}
.todo-right button {
    background: none;
    border: none;
    cursor: pointer;
    margin-left: 8px;
    font-size: 16px;
}
.flex-left {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
</style>