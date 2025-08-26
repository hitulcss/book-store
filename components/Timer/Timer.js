import React, { useEffect, useState } from "react";
import "./Timer.css";
import salepng from "../../public/images/sale.png";

const Timer = ({ deadline1 }) => {
    const parseDeadline = (deadlineStr) => {
        const [day, month, year, hours, minutes, seconds] =
            deadlineStr.split(/[- :]/);
        return new Date(year, month - 1, day, hours, minutes, seconds);
    };

    const calculateTimeLeft = () => {
        const deadline = parseDeadline(deadline1);
        const now = new Date();
        const difference = deadline - now;

        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor(
                    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
                ),
                minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((difference % (1000 * 60)) / 1000),
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());


    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        < div >
            {timeLeft?.days == 0 &&
                timeLeft?.minutes == 0 &&
                timeLeft?.seconds == 0 &&
                timeLeft?.hours == 0 ? (
                ""
            ) : (
                <div className="timer_box">
                    <img src={salepng} width="18px" alt="" />
                    <span className="timer_text"> Sale Ending In:</span>
                    {timeLeft?.days !== 0 && (
                        <span className="days">{timeLeft?.days} days</span>
                    )}
                    <span className="hours">{timeLeft?.hours} hours</span>
                    <span className="minutes">{timeLeft?.minutes} min</span>
                    <span className="seconds">{timeLeft?.seconds} sec</span>
                </div>
            )}

        </div >
    );
};

export default Timer;
