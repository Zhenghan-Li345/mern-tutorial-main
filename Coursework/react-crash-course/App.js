import React, { useState, useEffect } from 'react';

function App() {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Doctors Appointment', day: 'Feb 5th at 2:30pm', reminder: true },
        { id: 2, text: 'Meeting at School', day: 'Feb 6th at 1:30pm', reminder: false }
    ]);

    const [text, setText] = useState('');

    useEffect(() => {
        console.log('React practice component mounted! Initial tasks fetched from local state.');
    }, []);

    const onSubmit = (e) => {
        e.preventDefault();
        if (!text) {
            alert('Please add a task name');
            return;
        }

        const newTask = {
            id: Math.floor(Math.random() * 10000) + 1,
            text: text,
            day: 'Today',
            reminder: false
        };

        setTasks([...tasks, newTask]);
        setText('');
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    return (
        <div style={{ maxWidth: '400px', margin: '30px auto', border: '1px solid gray', padding: '20px', fontFamily: 'sans-serif' }}>
            <h2>React Task Tracker Practice</h2>

            <form onSubmit={onSubmit} style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Add Task Name"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    style={{ padding: '8px', width: '70%', marginRight: '5px' }}
                />
                <button type="submit" style={{ padding: '8px', background: 'black', color: 'white' }}>
                    Save
                </button>
            </form>

            <div>
                {tasks.length > 0 ? (
                    tasks.map((task) => (
                        <div
                            key={task.id}
                            style={{
                                background: '#f4f4f4',
                                padding: '10px',
                                margin: '5px 0',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}
                        >
                            <p>{task.text}</p>
                            <span
                                onClick={() => deleteTask(task.id)}
                                style={{ color: 'red', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                X
                            </span>
                        </div>
                    ))
                ) : (
                    <p>No Tasks To Show</p>
                )}
            </div>
        </div>
    );
}

export default App;