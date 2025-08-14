import { Scale, TrendingUp, Heart } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BMI.css';

function BMICalculator() {
   const [weight, setWeight] = useState('');
   const [height, setHeight] = useState('');
   const [unit, setUnit] = useState('metric');
   const [result, setResult] = useState(null);
   const navigate = useNavigate();

   const resetCalci = () => {
      setHeight('');
      setWeight('');
      setResult(null);
   };

   const calculate = () => {
      if (!height || !weight) return;

      let heightM = parseFloat(height);
      let weightKg = parseFloat(weight);

      if (unit === 'metric') {
         heightM = heightM / 100;
      } else {
         heightM = heightM * 0.0254;
         weightKg = weightKg * 0.453592;
      }

      const bmi = weightKg / (heightM * heightM);
      let category = '';
      let tip = '';
      let colorClass = '';

      if (bmi < 18.5) {
         category = 'Underweight';
         colorClass = 'under';
         tip = 'Consider consulting a healthcare provider about healthy weight gain strategies. Focus on nutrient-dense foods, regular meals, and strength training exercises.';
      } else if (bmi >= 18.5 && bmi <= 24.9) {
         category = "Normal Weight";
         colorClass = 'normal';
         tip = 'Great job maintaining a healthy weight! Continue with balanced nutrition, regular exercise, and adequate sleep.';
      } else if (bmi >= 25 && bmi <= 29) {
         category = 'Overweight';
         colorClass = 'over';
         tip = 'Consider incorporating more physical activity and focusing on portion control. Small changes like taking stairs and eating more vegetables can help.';
      } else {
         category = 'Obese';
         colorClass = 'obese';
         tip = 'It\'s recommended to consult with a healthcare provider for a personalized plan. Focus on sustainable lifestyle changes including balanced diet and regular exercise.';
      }

      setResult({
         bmi: bmi.toFixed(1),
         category,
         colorClass,
         tip
      });
   };

   return (
      <div className="bmi-page">
         {/* Left Side - Image */}
         <div className="left-img">
            <img src="./bmi-image.jpg" alt="Fitness" />
         </div>

         {/* Right Side - Calculator */}
         <div className="right-calculator">
            <div className="bmi-container">
               <div className='header'>
                  <h1 className='head'>BMI CALCULATOR</h1>
                  <p className='subhead'>Calculate your Body Mass Index</p>
               </div>

               <div className='buttons'>
                  <button onClick={() => setUnit('metric')} className={`button ${unit === 'metric' ? 'active' : ''}`}>
                     Metric
                  </button>
                  <button onClick={() => setUnit('imperial')} className={`button ${unit === 'imperial' ? 'active' : ''}`}>
                     Imperial
                  </button>
               </div>

               <div className='incontainer'>
                  <div>
                     <Scale size={28} style={{ position: "relative", top: 30 }} color='grey' />
                     <label style={{ color: "grey", position: "relative", left: 35, fontSize: 23 }}>
                        Weight {unit === 'metric' ? '(kg)' : '(lbs)'}
                     </label><br />
                     <input
                        type='text'
                        placeholder={unit === 'metric' ? "Enter weight in kg" : "Enter weight in lbs"}
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className='input' />
                  </div>
                  <div style={{ marginTop: 20 }}>
                     <label style={{ color: "grey", position: "relative", left: 25, fontSize: 23 }}>
                        <TrendingUp size={28} style={{ position: "relative", top: 30, left: -30 }} color='grey' />
                        Height {unit === 'metric' ? '(cm)' : '(inches)'}
                     </label><br />
                     <input
                        type='text'
                        placeholder={unit === 'metric' ? "Enter height in cm" : "Enter height in inches"}
                        onChange={(e) => setHeight(e.target.value)}
                        value={height}
                        className='input'
                     />
                  </div>
               </div>

               <button onClick={calculate} className='cal'>Calculate</button>

               {result && (
                  <div className='res'>
                     <p style={{ textAlign: "center", fontSize: 32, fontWeight: "bolder", color: "orange", marginBottom: 0 }}>{result.bmi}</p>
                     <p className={result.colorClass} style={{ textAlign: "center", marginTop: 0, fontSize: 24 }}>{result.category}</p>
                     <div>
                        <Heart color='red' size={30} style={{ position: "relative", top: 32 }} />
                        <span style={{ color: "orange", fontWeight: "bolder", marginLeft: 40, fontSize: 25 }}>Health Tip:</span>
                        <p style={{ color: "grey", fontSize: "24px" }}>{result.tip}</p>
                     </div>
                     <button onClick={resetCalci} className='cala'>Calculate Again</button>

                     {/* ✅ GET MEAL PLAN BUTTON */}
                     <button
                        onClick={() => navigate(`/meal-planner?bmi=${result.bmi}`)}
                        className='meal-plan-button'
                        style={{
                           marginTop: '1.5rem',
                           backgroundColor: 'orange',
                           color: 'white',
                           padding: '12px 20px',
                           border: 'none',
                           borderRadius: '8px',
                           fontWeight: 'bold',
                           cursor: 'pointer',
                           fontSize: '16px',
                           width: '100%'
                        }}
                     >
                        Get Personalized Meal Plan
                     </button>
                  </div>
               )}

               <div className='categories'>
                  <p style={{ color: "orange", fontSize: "1.2rem", fontWeight: "bold" }}>BMI Categories:</p>
                  <div className='reference-list'>
                     <div className='reference-item'><span>Underweight: </span><span>Below 18.5</span></div>
                     <div className='reference-item'><span>Normal weight: </span><span>18.5 - 24.9</span></div>
                     <div className='reference-item'><span>Overweight: </span><span>25 - 29.9</span></div>
                     <div className='reference-item'><span>Obese: </span><span>30 and above</span></div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default BMICalculator;
