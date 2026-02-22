# 🤖 AI Learning & Skill Acceleration Coach

An AI-powered platform for skill gap detection, personalized learning roadmaps, practice simulations, and mock interviews.

## 🚀 Features

- **Skill Gap Analysis**: AI-powered assessment to identify skill gaps for your target career
- **30-Day Learning Plan**: Personalized curriculum with daily tasks and weekly milestones
- **Mock Interview Simulator**: Practice with AI-powered interview questions
- **Knowledge Quizzes**: Test retention with adaptive quizzes and spaced repetition
- **Performance Tracking**: Monitor your progress with detailed analytics

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 + TypeScript + Tailwind CSS |
| **Backend** | FastAPI + Python 3.11 |
| **Database** | PostgreSQL |
| **Cache** | Redis |
| **AI** | OpenAI API |
| **Containerization** | Docker + Docker Compose |

## 📁 Project Structure

```
ai-learning-coach/
├── frontend/          # Next.js 14 application
│   ├── src/
│   │   ├── app/      # App router pages
│   │   └── components/ # React components
│   ├── Dockerfile
│   └── package.json
├── backend/           # FastAPI application
│   ├── main.py       # API endpoints
│   ├── requirements.txt
│   └── Dockerfile
├── docker-compose.yml # Orchestration
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 20+ (for local development)
- Python 3.11+ (for local development)

### Using Docker (Recommended)

1. Clone the repository:
```bash
cd E:\Projects\ai-learning-coach
```

2. Set up environment variables:
```bash
# Create .env file in backend directory
echo "OPENAI_API_KEY=your_api_key_here" > backend/.env
```

3. Start all services:
```bash
docker-compose up -d
```

4. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### Local Development

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## 📚 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/skill-gap-analysis` | POST | Analyze skill gaps |
| `/api/learning-plan` | POST | Generate learning plan |
| `/api/mock-interview` | POST | Generate interview questions |
| `/api/quiz` | POST | Generate quiz questions |
| `/api/performance/{user_id}` | GET | Get performance metrics |

## 🎯 Core Features

### 1. Skill Gap Analysis
- Input your target career and current skills
- AI analyzes gaps between current and required skills
- Prioritized skill recommendations
- Timeline estimates

### 2. 30-Day Learning Plan
- Personalized daily tasks
- Weekly milestones with deliverables
- Progress tracking
- Streak counter

### 3. Mock Interview Simulator
- Role-specific questions
- Technical and behavioral questions
- Recording capability
- Performance feedback

### 4. Knowledge Quizzes
- Adaptive difficulty
- Immediate feedback
- Detailed explanations
- Performance analytics

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
```
OPENAI_API_KEY=your_openai_api_key
DATABASE_URL=postgresql://user:password@localhost:5432/learningcoach
REDIS_URL=redis://localhost:6379
```

**Frontend (.env.local):**
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📝 Development Roadmap

- [x] Project setup with Next.js 14 and FastAPI
- [x] Dashboard with performance metrics
- [x] Skill gap analysis page
- [x] 30-day learning plan page
- [x] Mock interview simulator
- [x] Quiz system
- [ ] AI integration with OpenAI
- [ ] User authentication
- [ ] Database models and persistence
- [ ] Progress analytics dashboard
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with modern web technologies
- Powered by AI for personalized learning experiences
- Designed for continuous learning economy
