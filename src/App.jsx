import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import NewsFeed from './page/NewsFeed.tsx'
import NewsDetail from './page/NewsDetail.tsx'
import ArticleAdminConfig from './page/ArticleAdminConfig.tsx'

function App() {


  return (
      <BrowserRouter>
          <Routes>
            <Route path="/" element={<NewsFeed/>}/>
            <Route path="/1" element={<NewsDetail/>}></Route>
            <Route path="/admin" element={<ArticleAdminConfig/>}/>
          </Routes>
      </BrowserRouter>
  )
}

export default App
