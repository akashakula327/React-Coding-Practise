import {Component} from 'react'
import './index.css'

class WinOrLoseCard extends Component {
    render() {
        const {isWon,score, onRestart} = this.props

        return (
            <div className={`result-container ${
                isWon ? "win-container" : "lose-container"
            }`}>

                <div className="result-emoji-container">
                    <span className="result-emoji">
                        {isWon ? "🏆" : "🥺"}
                    </span>
                </div>

                <h2 className="result-heading">
                    {isWon ? "Memory master!" : "Oops! Try again."}
                </h2>

                <p className="result-description">
                    {isWon
                        ? "You remembered all 12 moods."
                        : "You've already tapped that emoji."}
                </p>

                <div className="final-score-container">
                    <p className="final-score-label">
                        FINAL SCORE
                    </p>

                    <h2 className="final-score">
                    {score} / 12
                    </h2>
                </div>

                <button
                    className="play-again-button"
                    onClick={onRestart}
                >
                    Play Again
                </button>

            </div>
        )
    }
}

export default WinOrLoseCard