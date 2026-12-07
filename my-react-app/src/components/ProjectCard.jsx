const ProjectCard = ({
  title,
  course,
  techStack = [],
  isCompleted = false,
  onSelect,
}) => {
  const cardStyle = {
    border: '1px solid var(--border, #d0d7e2)',
    borderTop: `4px solid ${isCompleted ? '#003366' : '#f2a900'}`,
    borderRadius: '10px',
    padding: '1.25rem',
    backgroundColor: 'var(--surface, #ffffff)',
    color: 'var(--text, #142238)',
    boxShadow: '0 6px 18px rgba(0, 34, 68, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '0.85rem',
  };

  const courseStyle = {
    fontSize: '0.8rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    color: '#4b5d78',
  };

  const titleStyle = {
    margin: 0,
    fontSize: '1.15rem',
    color: 'var(--apc-blue, #003366)',
  };

  const tagListStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.4rem',
    listStyle: 'none',
    margin: 0,
    padding: 0,
  };

  const tagStyle = {
    padding: '0.2rem 0.6rem',
    borderRadius: '999px',
    fontSize: '0.78rem',
    backgroundColor: '#fff3cc',
    color: '#5c4300',
  };

  const footerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const statusStyle = {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: isCompleted ? '#1a7f37' : '#9a6700',
  };

  const buttonStyle = {
    padding: '0.4rem 0.9rem',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: '#003366',
    color: '#ffffff',
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <article style={cardStyle}>
      <div>
        <span style={courseStyle}>{course}</span>
        <h3 style={titleStyle}>{title}</h3>
      </div>

      <ul style={tagListStyle}>
        {techStack.map((tech) => (
          <li key={tech} style={tagStyle}>{tech}</li>
        ))}
      </ul>

      <div style={footerStyle}>
        <span style={statusStyle}>{isCompleted ? 'Completed' : 'In progress'}</span>
        <button
          type="button"
          style={buttonStyle}
          onClick={() => onSelect?.({ title, course, techStack, isCompleted })}
        >
          View details
        </button>
      </div>
    </article>
  );
};

export default ProjectCard;
