
import Todoitem from "../Todoitem/Todoitem";
import "./Todolist.css";

const Todolist = () => {
    return <div className="todolist">
        <div className="todolist__wrapper container">
            {/* Input */}
            <ul className="todolist__list">
                <Todoitem/>
            </ul>
        </div>
    </div>;
}

export default Todolist;