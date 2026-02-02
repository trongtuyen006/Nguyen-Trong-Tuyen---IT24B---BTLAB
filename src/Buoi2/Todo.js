import "./Todo.css"

function Todo() {
    return (
        <div class="big-box">
            <div className="box">
                <h1>TODO</h1>
                <div className="input-group mb-3">
                    <input
                    type="text"
                    className="form_control"
                    placeholder="Input search key"
                    aria-label="Recipient's username"
                    aria-describedby="basic-addon2"/>
                    <span className="input-group-text" id="basic-addon2">Create</span>
                </div>
            </div>
        </div>
    )
}

export default Todo