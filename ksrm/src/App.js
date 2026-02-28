import logo from './logo.svg';
import './App.css';
import Link1 from './Links/Link1';
import Footer from './Footer/Footer';

function App() {
  return (
    <>
      <div className="App">
        {/* Header / Logo Section */}
        <header className="app-header">
          <h1>Welcome to <span className="highlight">KSRM College Portal</span></h1>
          <p className="tagline">Explore our programs, departments, and campus life</p>
        </header>

        {/* Main Content */}
        <main className="app-main">
          <Link1 />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}

export default App;
