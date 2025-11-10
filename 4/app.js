// Class Component
class ClassComponent extends React.Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    increment = () => {
        this.setState({ count: this.state.count + 1 });
    }

    render() {
        return (
            <div>
                <h2>Class Component</h2>
                <p>Count: {this.state.count}</p>
                <button onClick={this.increment}>Increment</button>
            </div>
        );
    }
}

// Function Component
function FunctionComponent() {
    const [count, setCount] = React.useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    return (
        <div>
            <h2>Function Component</h2>
            <p>Count: {count}</p>
            <button onClick={increment}>Increment</button>
        </div>
    );
}

// Main App
function App() {
    return (
        <div>
            <h1>React Components Demo</h1>
            <ClassComponent />
            <hr />
            <FunctionComponent />
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));