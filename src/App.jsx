import { useState, useRef, useEffect } from 'react'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  const [second, setSecond] = useState(0);
  const [minute, setMinute] = useState(25);
  const [breakLength, setBreakLength] = useState(5);
  const [play, setPlay] = useState(false);
  const timeLeftRef = useRef(null);

  let time = 0;
  const timer = () => {
    if (second === 0) {
      setMinute(minute === 0 ? breakLength - 1 : minute - 1);
    }
    setSecond((prev) => (prev === 0 ? 59 : prev - 1));
  };

  const beep = document.getElementById("beep");


  useEffect(() => {
    let condition = breakLength === 0 && second <= 10 && minute === 0;
    timeLeftRef.current.style.color = condition ? "red" : "white";
    if ((breakLength === 0 || minute === 0) && second === 0) {
      beep.play();
    }
    if (play) {
      setTimeout(timer, 1000);
    }
  }, [second, play]);

  const toggleButton = () => {
    const button = document.getElementById("start_stop");
    if (play) {
      button.classList.remove("fa-pause");
      button.classList.add("fa-play");
    } else {
      button.classList.remove("fa-play");
      button.classList.add("fa-pause");
    }
  };


  const reset = () => {
    setPlay(false);
    setMinute(25);
    setSecond(0);
    setBreakLength(5);
    if (play) toggleButton();
    if (beep) {
      beep.pause();
    }
  };
  return (
    <>
      <div className="container d-flex flex-column justify-content-center align-items-center">
        <h2>POMODORO CLOCK</h2>
        <div className="row">
          <div className="col-6">
            <div id="session-label" className="d-flex flex-column">
              <h4>Session Length</h4>
              <div className="input-group input-group-xs d-flex justify-content-center align-items-center">
                <div
                  className="input-group-text"
                  id="session-decrement"
                  onClick={() => {
                    if (minute > 0) {
                      setMinute(minute - 1);
                      setSecond(0);
                      setPlay(false);
                      if (play) toggleButton();
                    }
                  }}
                >
                  -
                </div>

                <div className="form-control text-center">{minute}</div>
                <div
                  className="input-group-text"
                  id="session-increment"
                  onClick={() => {
                    setMinute(minute + 1);
                    setSecond(0);
                    setPlay(false);
                    if (play) toggleButton();
                  }}
                >
                  +
                </div>
              </div>
            </div>
          </div>
          <div className="col-6">
            <div id="break-label" className="d-flex flex-column">
              <h4>Break Length</h4>
              <div className="input-group input-group-xs ">
                <div
                  className="input-group-text"
                  id="break-decrement"
                  onClick={() => {
                    if (breakLength > 1) {
                      setBreakLength(breakLength - 1);
                    }
                  }}
                >
                  -
                </div>
                <div className="form-control text-center">{breakLength}</div>
                <div
                  className="input-group-text"
                  id="break-increment"
                  onClick={() => {
                    if (breakLength > 1) {
                      setBreakLength(breakLength + 1);
                    }
                  }}
                >
                  +
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          id="clock"
          className="container d-flex flex-column justify-content-center align-items-center"
        >
          <h4 id="timer-lable">Session</h4>
          <p id="time-left" ref={timeLeftRef}>
            {" "}
            {`${minute < 10 ? "0" + minute : minute}:${second < 10 ? "0" + second : second
              }`}
          </p>
        </div>
        <div className="btn d-flex gap-5 justify-content-center align-items-center">
          <i
            className="fa fa-play"
            id="start_stop"
            aria-hidden="true"
            onClick={() => {
              setPlay((prev) => !prev);
              toggleButton();
            }}
          ></i>
          <i
            className="fa fa-repeat"
            id="reset"
            aria-hidden="true"
            onClick={reset}
          ></i>
        </div>
        <audio
          id="beep"
          preload="auto"
          src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/BeepSound.wav"
        ></audio>
      </div>
    </>
  );
};

export default App