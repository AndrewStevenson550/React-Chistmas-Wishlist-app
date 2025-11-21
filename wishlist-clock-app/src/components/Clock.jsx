import React, { useState, useEffect } from "react";

function Clock() {
  const calculateTimeLeft = () => {
    let year = new Date().getFullYear();
    // Christmas is on December 25th. Month is 0-indexed, so 11 is December.
    const christmasDate = new Date(year, 11, 25);
    const now = new Date();

    // If Christmas has passed for this year, calculate for next year
    if (now > christmasDate) {
      year += 1;
    }

    const difference = new Date(year, 11, 25) - now;

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // This will clear the timer when the component is unmounted
    return () => clearTimeout(timer);
  });

  return (
    <div className="clock">
      <h2>Countdown to Christmas</h2>
      <p>{timeLeft.days} Days {timeLeft.hours} Hours {timeLeft.minutes} Minutes {timeLeft.seconds} Seconds</p>
    </div>
  );
}

export default Clock;