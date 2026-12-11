import React, { Component } from 'react'

export default class TodoSearch extends Component {
  buttons=[
    {name:'All' },
    {name:'Active'},
    {name:'Done'},
  ]
  onSerchChange=(e)=>{
    const term=e.target.value
    this.props.onSerchChange(term)
  }
  render() {

    const btns=this.buttons.map((el)=>{
     const isActive=this.props.filter===el.name
     const clazz=isActive ? 'btn-info' : '  btn-outline-secondary' 
    return <button
      key={el.name}
      className={`btn ${clazz}`}
      onClick={()=>this.props.setFilter(el. name)}
    >{el.name}</button>
    })
    return (
      <div className='d-flex'>
        <input type="text" className='form-control'
        onChange={this.onSerchChange}
        placeholder='Search todo' />
      
         {btns}
      </div>
    )
  }
}
