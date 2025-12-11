// API Fake para o Kalygram

// Simular delay de rede
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Usuários fake
const fakeUsers = [
  { id: 1, username: 'Biel', password: 'Ga160805', name: 'Only biel', email: 'gabriel.mouramagsk7@gmail.com@email.com', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, username: 'maria', password: '123456', name: 'Maria Santos', email: 'maria@email.com', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, username: 'pedro', password: '123456', name: 'Pedro Costa', email: 'pedro@email.com', avatar: 'https://i.pravatar.cc/150?img=12' },
]

// Posts fake
const fakePosts = [
  {
    id: 1,
    userId: 1,
    username: 'usuario1',
    name: 'João Silva',
    avatar: 'https://i.pravatar.cc/150?img=1',
    image: 'https://picsum.photos/600/600?random=1',
    caption: 'Que dia lindo! ☀️ #natureza #fotografia',
    likes: 245,
    comments: [
      { id: 1, username: 'maria', text: 'Que foto incrível!', avatar: 'https://i.pravatar.cc/150?img=5' },
      { id: 2, username: 'pedro', text: 'Adorei!', avatar: 'https://i.pravatar.cc/150?img=12' }
    ],
    timestamp: '2 horas atrás'
  },
  {
    id: 2,
    userId: 2,
    username: 'maria',
    name: 'Maria Santos',
    avatar: 'https://i.pravatar.cc/150?img=5',
    image: 'https://picsum.photos/600/600?random=2',
    caption: 'Novo projeto em andamento! 🚀 #trabalho #design',
    likes: 189,
    comments: [
      { id: 3, username: 'usuario1', text: 'Parabéns!', avatar: 'https://i.pravatar.cc/150?img=1' }
    ],
    timestamp: '5 horas atrás'
  },
  {
    id: 3,
    userId: 3,
    username: 'pedro',
    name: 'Pedro Costa',
    avatar: 'https://i.pravatar.cc/150?img=12',
    image: 'https://picsum.photos/600/600?random=3',
    caption: 'Fim de semana perfeito! 🏖️',
    likes: 312,
    comments: [],
    timestamp: '1 dia atrás'
  },
  {
    id: 4,
    userId: 1,
    username: 'usuario1',
    name: 'João Silva',
    avatar: 'https://i.pravatar.cc/150?img=1',
    image: 'https://picsum.photos/600/600?random=4',
    caption: 'Café da manhã especial ☕',
    likes: 156,
    comments: [
      { id: 4, username: 'maria', text: 'Que delícia!', avatar: 'https://i.pravatar.cc/150?img=5' }
    ],
    timestamp: '2 dias atrás'
  },
  {
    id: 5,
    userId: 2,
    username: 'maria',
    name: 'Maria Santos',
    avatar: 'https://i.pravatar.cc/150?img=5',
    image: 'https://picsum.photos/600/600?random=5',
    caption: 'Novo look! 👗 #moda #style',
    likes: 423,
    comments: [
      { id: 5, username: 'pedro', text: 'Ficou linda!', avatar: 'https://i.pravatar.cc/150?img=12' },
      { id: 6, username: 'usuario1', text: 'Amei!', avatar: 'https://i.pravatar.cc/150?img=1' }
    ],
    timestamp: '3 dias atrás'
  }
]

// Stories fake
const fakeStories = [
  { id: 1, username: 'usuario1', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, username: 'maria', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, username: 'pedro', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 4, username: 'ana', avatar: 'https://i.pravatar.cc/150?img=9' },
  { id: 5, username: 'carlos', avatar: 'https://i.pravatar.cc/150?img=15' },
]

// Sugestões de usuários
const fakeSuggestions = [
  { id: 4, username: 'ana', name: 'Ana Lima', avatar: 'https://i.pravatar.cc/150?img=9', mutual: 'usuario1' },
  { id: 5, username: 'carlos', name: 'Carlos Oliveira', avatar: 'https://i.pravatar.cc/150?img=15', mutual: 'maria' },
  { id: 6, username: 'julia', name: 'Julia Ferreira', avatar: 'https://i.pravatar.cc/150?img=20', mutual: null },
]

export const api = {
  // Autenticação
  async login(username, password) {
    await delay(800)
    const user = fakeUsers.find(u => 
      (u.username === username || u.email === username) && u.password === password
    )
    if (user) {
      const { password: _, ...userWithoutPassword } = user
      return { success: true, user: userWithoutPassword }
    }
    return { success: false, error: 'Usuário ou senha incorretos' }
  },

  async signup(userData) {
    await delay(1000)
    const existingUser = fakeUsers.find(u => 
      u.username === userData.username || u.email === userData.email
    )
    if (existingUser) {
      return { success: false, error: 'Usuário ou email já cadastrado' }
    }
    const newUser = {
      id: fakeUsers.length + 1,
      ...userData,
      avatar: `https://i.pravatar.cc/150?img=${fakeUsers.length + 1}`
    }
    fakeUsers.push(newUser)
    const { password: _, ...userWithoutPassword } = newUser
    return { success: true, user: userWithoutPassword }
  },

  // Feed
  async getPosts() {
    await delay(500)
    return fakePosts
  },

  async likePost(postId) {
    await delay(300)
    const post = fakePosts.find(p => p.id === postId)
    if (post) {
      post.likes++
      return { success: true, likes: post.likes }
    }
    return { success: false }
  },

  async addComment(postId, comment) {
    await delay(400)
    const post = fakePosts.find(p => p.id === postId)
    if (post) {
      const newComment = {
        id: post.comments.length + 1,
        username: comment.username,
        text: comment.text,
        avatar: comment.avatar
      }
      post.comments.push(newComment)
      return { success: true, comment: newComment }
    }
    return { success: false }
  },

  // Stories
  async getStories() {
    await delay(400)
    return fakeStories
  },

  // Sugestões
  async getSuggestions() {
    await delay(300)
    return fakeSuggestions
  }
}

export default api

