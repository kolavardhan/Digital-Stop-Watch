import { Component } from 'react'
import './index.css'

class StopWatch extends Component {
    state = {
        time: 0,
        isStarted: false
    }

    componentWillUnmount() {
        clearInterval(this.timerId)
    }

    startBtn = () => {
        const {isStarted} = this.state
        if (!isStarted) {
            this.timerId = setInterval(this.tick, 10)
            this.setState({isStarted: true})
        }
    }

    tick = () => {
        this.setState((prevState) => ({
            time: prevState.time + 10
        }))
    }

    stopBtn = () => {
        clearInterval(this.timerId)
        this.setState({isStarted: false})
    }

    resetBtn = () => {
        clearInterval(this.timerId)
        this.setState({time: 0, isStarted: false})
    }

    formatTime = () => {
    const { time } = this.state

    const hours = Math.floor(time / 3600000)
    const minutes = Math.floor((time % 3600000) / 60000)
    const seconds = Math.floor((time % 60000) / 1000)
    const milliseconds = Math.floor((time % 1000) / 10) // 00–99

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(2, "0")}`
}

    render() {
        return <div className='stop-watch-bg'>
            <h1 className='swb-title'>Digital Stop Watch</h1>
            <div className='stop-watch-container'>
                <h3 className='stop-watch-text'>{this.formatTime()}</h3>
                <div className='btn-box'>
                    <button className="btn start-btn" type='button' onClick={this.startBtn}>Start</button>
                    <button className="btn stop-btn" type='button' onClick={this.stopBtn}>Stop</button>
                    <button className="btn reset-btn" type='button' onClick={this.resetBtn}>Reset</button>
                </div>
            </div>
        </div>
    }
}

export default StopWatch
