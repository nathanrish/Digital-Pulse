import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import './HistoricalData.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function HistoricalData({ regionId }) {
  const [period, setPeriod] = useState('24h');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHistoricalData();
  }, [period, regionId]);

  const fetchHistoricalData = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      if (period === '24h') {
        endpoint = `/population-index/history/24h/${regionId}`;
      } else if (period === 'week') {
        endpoint = `/population-index/history/week/${regionId}`;
      } else if (period === 'month') {
        endpoint = `/population-index/history/month/${regionId}`;
      }

      const response = await axios.get(`${API_BASE_URL}${endpoint}`);
      setData(response.data);
    } catch (error) {
      console.error('Error fetching historical data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatData = () => {
    if (!data || !data.data) return [];

    if (period === '24h') {
      return data.data.map(item => ({
        time: new Date(item.timestamp).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        index: item.value
      }));
    } else if (period === 'week') {
      return data.data.map(item => ({
        day: item.date,
        index: item.value
      }));
    } else if (period === 'month') {
      return data.data.map(item => ({
        date: `Day ${item.dayOfMonth}`,
        index: item.value
      }));
    }

    return [];
  };

  const calculateStats = () => {
    if (!data || !data.data || data.data.length === 0) {
      return { avg: 0, min: 0, max: 0 };
    }

    const values = data.data.map(item => item.value);
    const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length * 10) / 10;
    const min = Math.min(...values);
    const max = Math.max(...values);

    return { avg, min, max };
  };

  const chartData = formatData();
  const stats = calculateStats();
  const dataKey = period === '24h' ? 'time' : period === 'week' ? 'day' : 'date';

  return (
    <div className="historical-data">
      <h3>Historical Activity Data</h3>

      <div className="period-selector">
        <button
          className={`period-btn ${period === '24h' ? 'active' : ''}`}
          onClick={() => setPeriod('24h')}
        >
          Past 24 Hours
        </button>
        <button
          className={`period-btn ${period === 'week' ? 'active' : ''}`}
          onClick={() => setPeriod('week')}
        >
          Past Week
        </button>
        <button
          className={`period-btn ${period === 'month' ? 'active' : ''}`}
          onClick={() => setPeriod('month')}
        >
          Past Month
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Average</span>
          <span className="stat-value">{stats.avg}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Highest</span>
          <span className="stat-value">{stats.max}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Lowest</span>
          <span className="stat-value">{stats.min}</span>
        </div>
      </div>

      {loading ? (
        <div className="chart-loading">Loading chart...</div>
      ) : chartData.length > 0 ? (
        <div className="chart-container">
          {period === '24h' ? (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIndex" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis
                  dataKey="time"
                  stroke="#999"
                  style={{ fontSize: '12px' }}
                  tick={{ angle: -45, textAnchor: 'end', height: 80 }}
                />
                <YAxis stroke="#999" domain={[0, 100]} label={{ value: 'Index', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '2px solid #667eea',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [`${value}`, 'Index']}
                />
                <Area
                  type="monotone"
                  dataKey="index"
                  stroke="#667eea"
                  fillOpacity={1}
                  fill="url(#colorIndex)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis
                  dataKey={dataKey}
                  stroke="#999"
                  style={{ fontSize: '12px' }}
                />
                <YAxis
                  stroke="#999"
                  domain={[0, 100]}
                  label={{ value: 'Index', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '2px solid #667eea',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => [`${value}`, 'Index']}
                />
                <Bar dataKey="index" fill="#667eea" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      ) : (
        <div className="no-data">No data available</div>
      )}
    </div>
  );
}

export default HistoricalData;
