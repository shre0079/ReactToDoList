import './App.css'
import {useState} from "react";

function App() {

    let [todoList, setTodoList] = useState([]);

    let saveToDoList = (event) => {
        event.preventDefault();

        let toname = event.target.toname.value;

        if (!todoList.includes(toname)) {
            let finalToDoList = [...todoList, toname];
            setTodoList(finalToDoList);
        } else {
            alert("ToDo Name Already Exists");
        }


        event.target.toname.value = "";
    }

    let list = todoList.map((value, index) => {

        return (
            <TodoListItem value={value} key={index} indexNumber={index}
                          todoList={todoList}
                          setTodoList={setTodoList}
            />
        )
    })
    return (<div className="App">
        <h1>ToDoList</h1>
        <form onSubmit={saveToDoList}>
            <input type='text' name="toname"/>
            <button>Save</button>
        </form>

        <div className="outerDiv">
            {todoList.length === 0 && <p>No tasks yet </p>}
            <ul>
                {list}
            </ul>
        </div>

    </div>);
}

export default App;

function TodoListItem({value,indexNumber,todoList,setTodoList}) {

    let [status,setStatus] = useState(false)

    let deleteRow=()=>{
        let finalData=todoList.filter((value,index)=>index!=indexNumber)
        setTodoList(finalData);
    }

    let checkStatus=()=>{
        setStatus(!status);
    }

    return (
        <li className={(status)? 'completetodo': ''} onClick={checkStatus}>{indexNumber+1} {value} <span onClick={deleteRow}>&times;</span></li>
    )
};
