import './Stories.css'

function Stories({ stories }) {
  return (
    <div className="stories-container">
      <div className="stories-scroll">
        {stories.map(story => (
          <div key={story.id} className="story-item">
            <div className="story-avatar">
              <img src={story.avatar} alt={story.username} />
            </div>
            <div className="story-username">{story.username}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stories

