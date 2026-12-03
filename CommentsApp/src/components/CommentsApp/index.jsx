import { Component } from "react";
import CommentItem from "../CommentItem";
import {v4 as uuidv4} from 'uuid'
import './index.css'

const colorsList = [
    "#f59e0b",
    "#0b69ff",
    "#f97316",
    "#10b981",
    "#b91c1c",
    "#0ea5e9",
    "#64748b"
]


const initialCommentsList = [
]

class CommentsApp extends Component {
    state = {
        commentsList:initialCommentsList,
        name:"",
        comment:""
    }
    onSubmitForm = (event) => {
        event.preventDefault()
        const{name,comment}=this.state
        const profileColor = colorsList[Math.round(Math.random()*7)]

        const newComment = {
            id:uuidv4(),
            name:name,
            comment:comment,
            profileColor:profileColor,
            isLiked:false
        }

        this.setState(prevState=>({
            commentsList:[...prevState.commentsList,newComment]
        }))

        this.setState({
            name:"",
            comment:""
        })
    }
    onChangeName = (event) => {
        const name  = event.target.value;

        this.setState({
            name:name
        })
    }
    onChangeComment = (event) => {
        const comment = event.target.value;

        this.setState({
            comment:comment
        })
    }
    onLikeComment = (id) => {
        const{commentsList} = this.state;
        
        this.setState(prevState=>({
            commentsList:prevState.commentsList.map(each=> {
                if(each.id===id) {
                    return {...each,isLiked:!each.isLiked}
                }
                return each
            })
        }))
    }
    onDeleteComment = (id) => {
        const{commentsList} = this.state;
        const updatedCommentsList = commentsList.filter(each=> {
            return each.id!=id;
        })
        
        this.setState({
            commentsList:updatedCommentsList
        })
    }
    render () {
        const {commentsList,name,comment} = this.state;
        const commentsCount = commentsList.length;
        return(
            <div>
                <h1>Comments</h1>
                <div className="row">
                    <form className="form" onSubmit={this.onSubmitForm}>
                        <p>Say something about Startup Dev</p>
                        <input type="text" onChange={this.onChangeName} value={name} placeholder="Enter your name"/>
                        <br/>
                        <textarea rows={10} onChange={this.onChangeComment} value={comment} placeholder="Enter your comment"></textarea>
                        <br/>
                        <button className="button" type="submit">Add Comment</button>
                    </form>
                    <img className="comments-img" src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"/>
                </div>
                <hr/>
                <div className="comments-container">
                    <p><span className="comments-count">{commentsCount}</span>Comments</p>
                    {commentsList.map(each=> {
                        return <CommentItem commentsList={each} onLikeComment={this.onLikeComment} onDeleteComment={this.onDeleteComment}/>
                    })}
                </div>
            </div>
        )
    }
}


export default CommentsApp