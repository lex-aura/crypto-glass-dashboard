import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { motion, AnimatePresence } from 'framer-motion'; 
import { TrendingUp, DollarSign, Activity, Wallet, ArrowUpRight } from 'lucide-react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

const COINS = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: '44,230.50',
    change: '+2.4%',
    color: '#00f2ff', // Cyan
    rgba: 'rgba(0, 242, 255,',
    data: [42000, 42500, 42300, 43800, 43200, 44500, 44230],
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: '2,340.15',
    change: '+5.1%',
    color: '#8c52ff', // Purple
    rgba: 'rgba(140, 82, 255,',
    data: [2100, 2150, 2200, 2180, 2250, 2300, 2340],
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    price: '98.45',
    change: '-1.2%',
    color: '#00ff9d', // Green
    rgba: 'rgba(0, 255, 157,',
    data: [102, 100, 95, 98, 96, 99, 98],
  }
];

function App() {
  const [activeCoin, setActiveCoin] = useState(COINS[0]);

  // Chart Configuration
  const data = {
    labels: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', 'Live'],
    datasets: [
      {
        data: activeCoin.data,
        borderColor: activeCoin.color,
        backgroundColor: `${activeCoin.rgba} 0.1)`, 
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#fff',
        pointBorderColor: activeCoin.color,
        pointRadius: 4,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, 
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#666' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { display: false } },
    },
    animation: { duration: 1000 }
  };

  return (
    <div className="dashboard-container">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel dashboard-grid"
      >

        {/* --- LEFT SIDEBAR (Coin Selector) --- */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Header */}
          <div className="flex items-center gap-3">
            <div style={{background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '50%', display: 'inline-block'}}>
               <Activity size={24} color="white" />
            </div>
            <span style={{fontWeight: 'bold', fontSize: '1.2rem'}}>CryptoView</span>
          </div>

          {/* Coin List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <p style={{fontSize: '0.8rem', color: '#666', marginBottom: '5px'}}>MARKET ASSETS</p>
            
            {COINS.map((coin) => (
              <button 
                key={coin.id}
                onClick={() => setActiveCoin(coin)}
                className={`coin-btn ${activeCoin.id === coin.id ? 'active' : ''}`}
              >
                <div style={{
                  width: '10px', height: '10px', borderRadius: '50%', 
                  background: coin.color, boxShadow: `0 0 10px ${coin.color}`
                }}></div>
                <div style={{textAlign: 'left', flex: 1}}>
                  <div style={{fontWeight: 'bold'}}>{coin.name}</div>
                  <div style={{fontSize: '0.8rem', opacity: 0.6}}>{coin.symbol}</div>
                </div>
                <div style={{textAlign: 'right'}}>
                  <div style={{fontSize: '0.9rem'}}>${coin.price}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Portfolio Card */}
          <div className="glass-panel" style={{
            marginTop: 'auto', padding: '20px', 
            background: `linear-gradient(135deg, ${activeCoin.rgba} 0.2), rgba(0,0,0,0))`
          }}>
            <p style={{color: '#aaa', fontSize: '0.9rem', margin: 0}}>Total Balance</p>
            <h2 style={{margin: '5px 0', fontSize: '1.8rem'}}>$12,450.00</h2>
            <button style={{
              marginTop: '15px', width: '100%', padding: '12px', borderRadius: '8px', border: 'none',
              background: 'white', color: 'black', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'
            }}>
              <Wallet size={16} /> Connect Wallet
            </button>
          </div>
        </div>


        {/* --- RIGHT CONTENT (Chart) --- */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Top Bar */}
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px'}}>
            <div>
              <h1 style={{fontSize: '3rem', margin: 0, lineHeight: 1}}>${activeCoin.price}</h1>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
                 <span style={{
                   color: activeCoin.change.includes('+') ? '#00ff9d' : '#ff4d4d',
                   background: activeCoin.change.includes('+') ? 'rgba(0,255,157,0.1)' : 'rgba(255,77,77,0.1)',
                   padding: '5px 10px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px'
                 }}>
                   <TrendingUp size={16} /> {activeCoin.change}
                 </span>
                 <span style={{opacity: 0.5}}>Past 24 Hours</span>
              </div>
            </div>
            
            <div style={{display: 'flex', gap: '10px'}}>
              <button style={{padding: '10px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'white', cursor: 'pointer'}}>Sell</button>
              <button style={{padding: '10px 20px', borderRadius: '12px', border: 'none', background: activeCoin.color, color: '#000', fontWeight: 'bold', cursor: 'pointer'}}>Buy {activeCoin.symbol}</button>
            </div>
          </div>

          {/* Chart Area */}
          <div style={{flex: 1, minHeight: '300px', position: 'relative'}}>
            <Line data={data} options={options} />
          </div>

          {/* Timeframe Selectors (Visual Only) */}
          <div style={{display: 'flex', gap: '5px', background: 'rgba(255,255,255,0.05)', padding: '5px', borderRadius: '12px', width: 'fit-content'}}>
             {['1H', '1D', '1W', '1M', '1Y'].map((t, i) => (
               <div key={t} style={{
                 padding: '8px 16px', borderRadius: '8px', 
                 background: i === 1 ? 'rgba(255,255,255,0.1)' : 'transparent',
                 cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold'
               }}>{t}</div>
             ))}
          </div>
          
          {/* Signature */}
           <div style={{marginTop: 'auto', textAlign: 'right', opacity: 0.3, fontSize: '0.8rem'}}>
             Designed & Developed by Alex Opiyo Odhiambo.
           </div>

        </div>

      </motion.div>
    </div>
  );
}

export default App;