// Class Component - User Card
class UserCard extends React.Component {
    render() {
        return (
            <div style={{border: '1px solid #ccc', padding: '10px', margin: '10px'}}>
                <h3>{this.props.name}</h3>
                <p>Age: {this.props.age}</p>
                <button onClick={() => this.props.onGreet(this.props.name)}>
                    Greet
                </button>
            </div>
        );
    }
}

// Function Component - Welcome Message
function WelcomeMessage({ message, onClear }) {
    return (
        <div style={{backgroundColor: '#f0f0f0', padding: '10px'}}>
            <p>{message}</p>
            <button onClick={onClear}>Clear</button>
        </div>
    );
}

// Main App
function SimpleApp() {
    const [greeting, setGreeting] = React.useState('');

    const handleGreet = (name) => {
        setGreeting(`Hello, ${name}!`);
    };

    const clearGreeting = () => {
        setGreeting('');
    };

    return (
        <div>
            <h1>Simple React Example</h1>
            {greeting && <WelcomeMessage message={greeting} onClear={clearGreeting} />}
            <UserCard name="Alice" age={25} onGreet={handleGreet} />
            <UserCard name="Bob" age={30} onGreet={handleGreet} />
        </div>
    );
}

ReactDOM.render(<SimpleApp />, document.getElementById('root'));