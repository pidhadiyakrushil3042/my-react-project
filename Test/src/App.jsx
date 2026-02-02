import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Web from './component/web';
import Book from './component/book';
import Booking from './component/booking';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Web />} />
        <Route path="/book" element={<Book />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
