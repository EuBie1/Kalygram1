import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/fakeApi'
import Post from '../components/Post'
import Stories from '../components/Stories'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import './Feed.css'

function Feed({ user, onLogout }) {
  const [posts, setPosts] = useState([])
  const [stories, setStories] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadFeed()
  }, [])

  const loadFeed = async () => {
    setLoading(true)
    try {
      const [postsData, storiesData, suggestionsData] = await Promise.all([
        api.getPosts(),
        api.getStories(),
        api.getSuggestions()
      ])
      setPosts(postsData)
      setStories(storiesData)
      setSuggestions(suggestionsData)
    } catch (error) {
      console.error('Erro ao carregar feed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async (postId) => {
    const result = await api.likePost(postId)
    if (result.success) {
      setPosts(posts.map(post => 
        post.id === postId ? { ...post, likes: result.likes } : post
      ))
    }
  }

  const handleComment = async (postId, commentText) => {
    const result = await api.addComment(postId, {
      username: user.username,
      text: commentText,
      avatar: user.avatar
    })
    if (result.success) {
      setPosts(posts.map(post => 
        post.id === postId 
          ? { ...post, comments: [...post.comments, result.comment] }
          : post
      ))
    }
  }

  if (loading) {
    return (
      <div className="feed-loading">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className="feed-wrapper">
      <Header user={user} onLogout={onLogout} />
      
      <div className="feed-container">
        <div className="feed-main">
          <Stories stories={stories} />
          
          <div className="posts-container">
            {posts.map(post => (
              <Post
                key={post.id}
                post={post}
                currentUser={user}
                onLike={handleLike}
                onComment={handleComment}
              />
            ))}
          </div>
        </div>

        <Sidebar user={user} suggestions={suggestions} />
      </div>
    </div>
  )
}

export default Feed

