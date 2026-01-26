import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

export default function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <p className="clock">
        Current Date and Time: <span>{format(now, 'dd-MM-yyyy HH:mm:ss')}</span>
      </p>
    </div>
  );
}
