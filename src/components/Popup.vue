<template>
    <div class="modal-overlay">
        <div class="modal-card">
            <div class="modal-header">
                <h3>{{ mode === 'add' ? 'Add Todo' : 'Edit Todo' }}</h3>
                <p>{{ mode === 'add' ? 'Create a new todo' : 'Update your todo' }}</p>
                <button class="close-btn" @click="this.toggleFunc">x</button>
            </div>

            <div class="modal-body">
                <label>Name</label>
                <input v-model="todoData.name" type="text" placeholder="Todo name..."/>

                <label>Due Date</label>
                <input v-model="todoData.date_time" type="datetime-local" />
            </div>

            <div v-if="mode != 'add'" class="toggle-wrapper">
                <label class="switch">
                    <input v-model="done" type="checkbox" />
                    <span class="slider"></span>
                </label>
                <span class="toggle-label">Completed</span>
            </div>

            <div class="modal-footer">
                <button class="cancel-btn" @click="this.toggleFunc">Cancel</button>
                <button v-if="mode === 'add'" @click="this.updateDataButton" class="create-btn">Create</button>
                <button v-else @click='this.updateDataButton' class="create-btn">Edit</button>
            </div>

        </div>
    </div>
</template>

<script>
    export default {
        props: {
            mode: {
                type: String,
                default: "edit"
            },
            toggleFunc: Function,
            todoObject: Object,
            addTodo: Function,
            updateTodo: Function,
        },
        methods: {
            convertDateToString(dateData) {
                const date = new Date(dateData);
                const day = String(date.getDate()).padStart(2, '0');
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const year = date.getFullYear();
                const hours = String(date.getHours()).padStart(2, '0');
                const minutes = String(date.getMinutes()).padStart(2, '0');
                const formatted = `${day}/${month}/${year} ${hours}:${minutes}:00`;
                return formatted
            },
            convertStringIntoDate(dateData) {
                const date = new Date(dateData.replace(/\//g, "-"));

                const formatted =
                  date.getFullYear() +
                  "-" +
                  String(date.getMonth() + 1).padStart(2, "0") +
                  "-" +
                  String(date.getDate()).padStart(2, "0") +
                  "T" +
                  String(date.getHours()).padStart(2, "0") +
                  ":" +
                  String(date.getMinutes()).padStart(2, "0");

                return formatted

            },
            updateDataButton() {
                if(this.mode === "edit") {
                    this.todoData.done = this.done
                    this.todoData.id = this.todoObject.id
                    this.updateTodo(this.todoData)
                } else {
                    this.addTodo(this.todoData)
                }
            },
        },
        mounted() {
            if(this.mode === "edit") {
                const date = this.convertStringIntoDate(this.todoObject.date_time)
                this.todoData.date_time = date
                this.todoData.name = this.todoObject.name
                this.done = this.todoData.done
            }
        },
        data() {
            return {
                done: false,
                date: "",
                todoData: {
                    name: "",
                    date_time: new Date(),
                }
            }
        }
    }
</script>

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    justify-content: center;
    align-items: center;
}
.modal-card {
    background: #fff;
    border-radius: 8px;
    width: 400px;
    padding: 20px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    position: relative;
}
.modal-header h3 {
    margin: 0;
}
.modal-header p {
    font-size: 14px;
    color: #666;
    margin-bottom: 15px;
}
.close-btn {
    position: absolute;
    top: 12px;
    right: 15px;
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
}
.modal-body label {
    display: block;
    margin: 10px 0 5px;
    font-weight: 600;
}
.modal-body input {
    width: 95%;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 6px;
}
.modal-footer {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
}
.cancel-btn,
.create-btn {
    padding: 8px 15px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
}
.cancel-btn {
    background: #f0f0f0;
    margin-right: 10px;
}
.create-btn {
    background: #000;
    color: #fff;
}
.toggle-wrapper {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 15px;
}
.switch {
    position: relative;
    display: inline-block;
    width: 40px;
    height: 20px;
}
.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}
.slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    border-radius: 20px;
    transition: .3s;
}

.slider:before {
    position: absolute;
    content: "";
    height: 14px;
    width: 14px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    border-radius: 50%;
    transition: .3s;
}
.switch input:checked + .slider {
    background-color: #4CAF50;
}
.switch input:checked + .slider:before {
    transform: translateX(20px);
}
.toggle-label {
    font-size: 14px;
    color: #444;
}