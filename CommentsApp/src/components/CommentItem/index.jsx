import { Component } from "react";
import {ThumbsUp,Trash} from 'lucide-react'
import './index.css'

class CommentItem extends Component {
    
    onClickLike = () => {
        const {commentsList,onLikeComment} = this.props;
        const {id} = commentsList;
        onLikeComment(id)
        

    }
    onClickDeleteBtn = () => {
         const {commentsList,onDeleteComment} = this.props;
        const {id} = commentsList;
        onDeleteComment(id)
    }
    render () {
        const {commentsList} = this.props;
        const {id,name,comment,profileColor,isLiked} = commentsList;
        const profileIcon = name[0];
        return(
            <div className="comment-item-container" id={id}>
                <div className="row">
                <div className="profile" style={{backgroundColor:profileColor}}>{profileIcon}</div>
                <h2>{name}</h2>
                <p>less than a minute ago</p>
                </div>
                <p className="comment">{comment}</p>
                <div>
                    
                    <button onClick={this.onClickLike} className={isLiked?'liked':""}><ThumbsUp/></button>
                    <Trash onClick={this.onClickDeleteBtn}/>
                </div>
            </div>
        )
    }
}

export default CommentItem