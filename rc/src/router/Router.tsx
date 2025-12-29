import { Route, Routes } from 'react-router-dom';
import MainPage from '../pages/MainPage';
import SecondPage from '../pages/SecondPage';


const Router = () => {
    return (
        <Routes>
            <Route path="/mainpage" index element={<MainPage />} />
            <Route path="/secondpage" index element={<SecondPage />} />
        </Routes>
    );
};

export default Router;