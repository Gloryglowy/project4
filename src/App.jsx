import React, { Component } from 'react'
import './App.css'

export default class App extends Component {
  constructor(){
    super();
    this.state = {data: {
      name : "K Glory",
      role : "Part Time Developer",
      bio : "I write code the way some people write poetry",
      status: [{label: "Posts", value: "30"}, {label: "Followers", value: "1M"}, {label: "Following", value: "2"}]
    }};
  }
  render() {
    const { data } = this.state;
    const BASEURL = import.meta.env.VITE_BASE_URL;
    return (
     <div className="card-container">
  <div className="profile">
    <img src="project4.png" alt="profile" />

    <div className="details">
      <h2>{data.name}</h2>
      <p className="role">{data.role}</p>
      <p className="bio">{data.bio}</p>

      <div className="actions">
        <button className="follow">Follow</button>
        <button className="message">Message</button>
      </div>
    </div>
  </div>

  <div className="stats">
    {data.status.map((d) => (
      <div className="stat" key={d.label}>
        <p className="value">{d.value}</p>
        <p className="label">{d.label.toUpperCase()}</p>
      </div>
    ))}
  </div>
</div>
    )
  }
}