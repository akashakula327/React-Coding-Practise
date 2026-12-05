import { Component } from "react";
import './index.css'

class EmojiCard extends Component {
    state = {
        clickedList :[]
    }
    onClickEmoji = () => {
        const {emojisList,onEmojiClick} = this.props;
        const {id} = emojisList
        onEmojiClick(id)
        
    }
    render() {
        const {emojisList} = this.props;
        const {id,emojiName,emoji} = emojisList
        return(
            <div className="emoji-card" onClick={this.onClickEmoji} id={id}>
                <h1>{emoji}</h1>
                <p>{emojiName}</p>
            </div>
        )
    }
}

export default EmojiCard