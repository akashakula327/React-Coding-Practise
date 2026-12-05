import { Component } from "react";
import {Zap,Trophy} from 'lucide-react'
import './index.css'
import Navbar from "../Navbar";
import EmojiCard from "../EmojiCard";
import WinOrLoseCard from "../WinOrLoseCard";


const emojisList = [
    {id: 1, emojiName: "Cowboy", emoji: "🤠"},
    {id: 2, emojiName: "Party", emoji: "🥳"},
    {id: 3, emojiName: "Cool", emoji: "😎"},
    {id: 4, emojiName: "Nerd", emoji: "🤓"},
    {id: 5, emojiName: "Angel", emoji: "😇"},
    {id: 6, emojiName: "Giggle", emoji: "🤭"},
    {id: 7, emojiName: "Sleepy", emoji: "😴"},
    {id: 8, emojiName: "Mind Blown", emoji: "🤯"},
    {id: 9, emojiName: "Wink", emoji: "😜"},
    {id: 10, emojiName: "Star Eyes", emoji: "🤩"},
    {id: 11, emojiName: "Happy Cat", emoji: "😺"},
    {id: 12, emojiName: "Ghost", emoji: "👻"}
]

class EmojiGame extends Component {
    state = {
        emojisList:emojisList,
        clickedList :[],
        gameOver:false,
        bestScore:0,
        isWon:false
    }
    onEmojiClick = (id) => {
        const {clickedList, bestScore} = this.state;

        const isCliked = clickedList.includes(id)
        if(isCliked) {
            this.setState({
            gameOver:true,
            isWon:false
        })
        }
        else {
    const updatedList = [...clickedList, id]

    const randomEmojis = [...emojisList].sort(
        () => Math.random() - 0.5
    )

    this.setState({
        clickedList: updatedList,
        emojisList: randomEmojis,
        bestScore: Math.max(bestScore, updatedList.length),
        isWon: updatedList.length === 12,
        gameOver: updatedList.length === 12
    })
}
        
    }
    onRestart = () => {
        this.setState({
            gameOver:false,
            clickedList:[],
            isWon:false
        })
    }
    render () {
        const {emojisList,gameOver,clickedList,bestScore,isWon} = this.state;
        const score = clickedList.length
        console.log(this.state)
        return(
            <div>
                <Navbar onRestart={this.onRestart}/>
                <div className="game-header">
                    <p className="game-label">TRAIN YOUR BRAIN</p>
                    <h1 className="game-heading">Think. Tap. Remember.</h1>
                    <p className="game-description">Tap every mood once. Dont get tricked by the shuffle !</p>
                </div>
                <div className="score-container">

    <div className="score-card">
        <div className="score-icon-container current-score-icon">
            <Zap className="score-icon"/>
        </div>

        <div className="score-details">
            <p className="score-label">
                CURRENT SCORE
            </p>

            <h2 className="score-value">
                {score}
                <span className="maximum-score"> / 12</span>
            </h2>
        </div>
    </div>

    <div className="score-card">
        <div className="score-icon-container best-score-icon">
            <Trophy className="score-icon"/>
        </div>

        <div className="score-details">
            <p className="score-label">
                PERSONAL BEST
            </p>

            <h2 className="score-value">
                {bestScore}
            </h2>
        </div>
    </div>

              </div>
              <div className="">
               {gameOver ? (
    <div className="result-wrapper">
        <WinOrLoseCard
            isWon={isWon}
            score={score}
            onRestart={this.onRestart}
        />
    </div>
) : (
    <div className="game-board">
        {emojisList.map(each => {
            return (
                <EmojiCard
                    key={each.id}
                    emojisList={each}
                    onEmojiClick={this.onEmojiClick}
                />
            )
        })}
    </div>
)}
              </div>
            </div>
        )
    }
}


export default EmojiGame