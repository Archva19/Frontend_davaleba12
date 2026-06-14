import React from 'react'
import '../App.css'

export default function UserCard(props) {
  return (
    <div className = {`userCard ${props.changeColor}`} >
        <h1>Name: {props.name}</h1>
        <p>Age: {props.age}</p>
        <p>Role: {props.role}</p>
        <p>Skills: {props.skills}</p>
        <img className = "userImg" src={props.photo} alt="UserImage" />
    </div>
  )
}
