import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TabsList from './components/TabsList';
import DataTable from './components/DataTable';

function App() {
  return (
    <div className="app-root">
      <Sidebar />
      <main className="main-area">
        <Header />
        <SummaryCards />
        <TabsList />
        <div className="table-wrapper">
          <DataTable />
        </div>
      </main>
    </div>
  );
}

export default App;
