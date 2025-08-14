import React, { useState, useEffect } from 'react';
import {api} from './../api.js'
import './DashBoard.css';
import CalorieChart from "./calorieChart";
import { useParams } from 'react-router-dom';
const Dashboard = ({ userEmail }) => {
      const { email } = useParams(); // Get email from URL
  const effectiveEmail = email || "rushithakona@gmail.com";
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [chartPeriod, setChartPeriod] = useState('Daily');
  const [stepInput, setStepInput] = useState('');
  const [calculatedCalories, setCalculatedCalories] = useState(245);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [chartData, setChartData] = useState({
    Daily: [],
    Weekly: [],
    Monthly: []
  });

  const images = [
    { url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=400&fit=crop', title: 'Track Your Progress', text: 'Monitor your daily activities and see your improvement' },
    { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=400&fit=crop', title: 'Personalized Workouts', text: 'Custom exercise plans tailored to your fitness level' },
    { url: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=1200&h=400&fit=crop', title: 'Nutrition Guidance', text: 'Meal plans that complement your fitness goals' },
    { url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&h=400&fit=crop', title: 'Community Support', text: 'Connect with others on similar fitness journeys' },
    { url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&h=400&fit=crop', title: 'Achieve Your Goals', text: 'Set targets and celebrate your milestones' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
     const fetchCalorieData = async () => {
    try {
      console.log('Fetching data for:', userEmail); // Debug log
      const response = await fetch(`${api}/calorie-data/${userEmail}`);
      const res = await response.json();
      console.log('API Response:', res); // Debug log

      if (res.success) {
        console.log('Received data:', res.data);// Debug log
        setChartData({
          Daily: res.data.daily || [],
          Weekly: res.data.weekly || [],
          Monthly: res.data.monthly|| []
        });
        console.log("chartdata:",chartData)
      } else {
        setError(res.message);
      }
    } catch (err) {
      console.error('Fetch error:', err); // Debug log
      setError('Failed to fetch calorie data');
    } finally {
      setLoading(false);
    }
  };

  fetchCalorieData();
}, [userEmail]);
  const calculateCalories = () => {
    const steps = parseInt(stepInput) || 0;
    const calories = Math.round(steps * 0.04);
    setCalculatedCalories(calories);
  };

  const stats = [
    { label: 'Steps Today', value: '8,547', change: '+12%', color: '#4CAF50' },
    { label: 'Calories Burned', value: '432', change: '+8%', color: '#FF6B35' },
    { label: 'Active Minutes', value: '47', change: '+15%', color: '#2196F3' },
    { label: 'Weekly Progress', value: '73%', change: '+5%', color: '#9C27B0' }
  ];

  const healthMetrics = [
    { label: 'BMI', value: '22.5', status: 'Normal', color: '#4CAF50' },
    { label: 'Body Fat', value: '18%', status: 'Healthy', color: '#2196F3' },
    { label: 'Hydration', value: '85%', status: 'Good', color: '#00BCD4' },
    { label: 'Resting HR', value: '62', status: 'Excellent', color: '#9C27B0' }
  ];

  return (
    <div className="dashboard">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="image-slider">
          {images.map((image, index) => (
            <div
              key={index}
              className={`slide ${index === currentImageIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image.url})` }}
            />
          ))}
        </div>
        <div className="hero-content">
          <h1 className="hero-title">{images[currentImageIndex].title}</h1>
          <p className="hero-text">{images[currentImageIndex].text}</p>
        </div>
        <div className="indicators">
          {images.map((_, index) => (
            <span
              key={index}
              className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </div>
      </div>

      <div className="content-container">
        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card" style={{ color: stat.color }}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-change">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Main Layout */}
        <div className="main-layout">
          {/* Chart Section */}
          <div className="chart-section">
            <div className="chart-header">
              <h2 className="chart-title">Daily Calorie Intake</h2>
              <div className="toggle-buttons">
                {['Daily', 'Weekly', 'Monthly'].map(period => (
                  <button
                    key={period}
                    className={`toggle-button ${chartPeriod === period ? 'active' : ''}`}
                    onClick={() => setChartPeriod(period)}
                  >
                    {period}    
                  </button>
                ))}
              </div>
            </div>
            {loading ? (
              <div className="loading-message">Loading calorie data...</div>
            ) : error ? (
              <div className="no-data-message">
                <p>{error}</p>
                <p>Start tracking your calories to see your progress!</p>
              </div>
            ) : (
              <div className="line-chart">
                <CalorieChart chartPeriod={chartPeriod} chartData={chartData} />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="sidebar">
            {/* Calorie Burn Tracker */}
            <div className="sidebar-card calorie-tracker">
              <h3 className="sidebar-title">Calorie Burn Tracker</h3>
              <div className="input-group">
                <input
                  type="number"
                  placeholder="Enter steps count..."
                  value={stepInput}
                  onChange={(e) => setStepInput(e.target.value)}
                  className="input"
                />
                <button onClick={calculateCalories} className="calculate-button">
                  Calculate
                </button>
              </div>
              <div className="circle-container">
                <div
                  className="circle-progress"
                  style={{
                    background: `conic-gradient(#FF4500 0deg, #FF6B35 ${(calculatedCalories / 500) * 360}deg, #374151 ${(calculatedCalories / 500) * 360}deg)`
                  }}
                >
                  <div className="circle-inner">
                    <span className="circle-number">{calculatedCalories}</span>
                    <span className="circle-text">kcal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Health Metrics Section */}
        <div className="health-metrics">
          {healthMetrics.map((metric, index) => (
            <div key={index} className="metric-card" style={{ borderLeft: `4px solid ${metric.color}` }}>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-status" style={{ color: metric.color }}>{metric.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;