import "./starfield.css"

export const Starfield = () => {
  return (
    <div className="starfield">
      <div
        className="star large-star"
        style={{ top: "15%", left: "10%", animationDelay: "0s" }}
      ></div>
      <div
        className="star large-star"
        style={{ top: "25%", left: "80%", animationDelay: "2s" }}
      ></div>
      <div
        className="star large-star"
        style={{ top: "60%", left: "30%", animationDelay: "4s" }}
      ></div>
      <div
        className="star large-star"
        style={{ top: "80%", left: "70%", animationDelay: "6s" }}
      ></div>
      <div
        className="star large-star"
        style={{ top: "5%", left: "90%", animationDelay: "8s" }}
      ></div>
      <div
        className="star large-star"
        style={{ top: "95%", left: "5%", animationDelay: "10s" }}
      ></div>

      <div
        className="star medium-star"
        style={{ top: "10%", left: "45%", animationDelay: "1s" }}
      ></div>
      <div
        className="star medium-star"
        style={{ top: "35%", left: "15%", animationDelay: "3s" }}
      ></div>
      <div
        className="star medium-star"
        style={{ top: "55%", left: "85%", animationDelay: "5s" }}
      ></div>
      <div
        className="star medium-star"
        style={{ top: "90%", left: "20%", animationDelay: "7s" }}
      ></div>
      <div
        className="star medium-star"
        style={{ top: "30%", left: "60%", animationDelay: "9s" }}
      ></div>
      <div
        className="star medium-star"
        style={{ top: "70%", left: "50%", animationDelay: "11s" }}
      ></div>
      <div
        className="star medium-star"
        style={{ top: "20%", left: "25%", animationDelay: "13s" }}
      ></div>
      <div
        className="star medium-star"
        style={{ top: "85%", left: "80%", animationDelay: "15s" }}
      ></div>
    </div>
  )
}