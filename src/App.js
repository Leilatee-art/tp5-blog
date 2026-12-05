import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Articles from './Articles';
import NavBar from './NavBar';
import NotFound from './NotFound';
import ArticleDetail from './ArticleDetail';

function App() {
    return (
        <div>
            <NavBar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />

                <Route path="/articles">
                    <Route index element={<Articles />} />
                  <Route path=":id" element={<ArticleDetail />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
}

export default App;