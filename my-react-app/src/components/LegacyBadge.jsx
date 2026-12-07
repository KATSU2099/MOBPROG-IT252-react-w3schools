import { Component } from 'react';

/**
 * ES6 Class Component: a "legacy" style student badge.
 * Shows: class syntax, constructor + super(props), this.state,
 * an arrow-function class property, functional setState, destructuring.
 */
class LegacyBadge extends Component {
  static defaultProps = {
    name: 'Your Name',
    program: 'BS Information Technology',
    course: 'MOBPROG-IT252',
    github: 'KATSU2099',
  };

  constructor(props) {
    super(props);
    this.state = {
      showDetails: false,
      clickCount: 0,
    };
  }

  // Arrow function class property keeps `this` bound to the component
  toggleDetails = () => {
    this.setState((prevState) => ({
      showDetails: !prevState.showDetails,
      clickCount: prevState.clickCount + 1,
    }));
  };

  render() {
    const { name, program, course, github } = this.props;
    const { showDetails, clickCount } = this.state;

    return (
      <section style={styles.badge} aria-label="Student Badge">
        <h3 style={styles.name}>{name}</h3>
        <p style={styles.program}>{program}</p>

        {showDetails && (
          <div style={styles.details}>
            <p>Course: {course}</p>
            <p>GitHub: @{github}</p>
          </div>
        )}

        <button type="button" style={styles.button} onClick={this.toggleDetails}>
          {showDetails ? 'Hide details' : 'Show details'}
        </button>
        <small style={styles.counter}>Toggled {clickCount} time(s)</small>
      </section>
    );
  }
}

const styles = {
  badge: {
    maxWidth: '320px',
    padding: '16px',
    border: '2px solid #4f46e5',
    borderRadius: '12px',
    background: '#eef2ff',
    color: '#1e1b4b',
    fontFamily: 'sans-serif',
  },
  name: { margin: '0 0 4px' },
  program: { margin: '0 0 12px', fontWeight: 'bold' },
  details: { margin: '0 0 12px', fontSize: '0.9rem' },
  button: {
    padding: '6px 12px',
    border: 'none',
    borderRadius: '6px',
    background: '#4f46e5',
    color: '#fff',
    cursor: 'pointer',
  },
  counter: { display: 'block', marginTop: '8px', opacity: 0.7 },
};

export default LegacyBadge;
