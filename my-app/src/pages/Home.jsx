import MarketSnapshot from '../components/MarketSnapshot';
import Signals from '../components/Signals';
import NewsList from '../components/NewsList';
import Chat from '../components/Chat';

const Home = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <MarketSnapshot />
      <Signals />
      <NewsList />
      <Chat />
    </div>
  );
};

export default Home;
