import { Component } from "react";
import {Smile,RotateCcw} from 'lucide-react'
import './index.css'

class Navbar extends Component {
    onClickRestart = ()=> {
        const {onRestart} = this.props;
        onRestart()
    }
    render () {
        return(
            <div className="navbar">
                <div className="navbar-content">
                <div className="logo-container">
                    <div className="logo-icon-container">
                        <Smile className="logo-icon"/>
                    </div>
                    <div className="logo-text-container">
                    <h2 className="game-title">Moodmatch</h2>
                    <p className="game-tagline">THE MEMORY CLUB</p>
                    </div>
                </div>
                <button onClick={this.onClickRestart} className="restart-button"><RotateCcw className="restart-icon"/></button>
                
                </div>
            </div>
        )
    }
}


export default Navbar