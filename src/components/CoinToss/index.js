import {Component} from 'react'
import './index.css'
class CoinToss extends Component {
  state = {
    TotalCount: 0,
    HeadsCount: 0,
    TailsCount: 0,
    Img: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
  }

  onToss = () => {
    const tossResult = Math.floor(Math.random() * 2)
    if (tossResult === 0) {
      this.setState(prevState => ({
        TotalCount: prevState.TotalCount + 1,
        HeadsCount: prevState.HeadsCount + 1,
        Img: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
      }))
    } else {
      this.setState(prevState => ({
        TotalCount: prevState.TotalCount + 1,
        TailsCount: prevState.TailsCount + 1,
        Img: 'https://assets.ccbp.in/frontend/react-js/tails-img.png',
      }))
    }
  }

  onReset=()=>{
    this.setState(prevState => ({
        TotalCount: 0,
        HeadsCount: 0,
        TailsCount:0,
        Img: 'https://assets.ccbp.in/frontend/react-js/heads-img.png',
      }))

  }



  render() {
    const {TotalCount, TailsCount, HeadsCount, Img} = this.state
    return (
      <div className="background-container">
        <div className="card-container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="para-1">Heads (or) Tails</p>
          <img className="image-one" alt="toss result" src={Img} />
          <div>
            <button onClick={this.onToss} className="btn">
              Toss Coin
            </button>
            <button onClick={this.onReset} className="btn">
              Reset
            </button>
          </div>

          <div className="Result-container">
            <p className="para-2">total: {TotalCount} </p>
            <p className="para-2">Heads: {HeadsCount} </p>
            <p className="para-2">Tails: {TailsCount} </p>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
