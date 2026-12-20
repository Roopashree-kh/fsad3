import React from "react";

class Header extends React.Component {
  render() {
    return (
      <div className="header">
        <h1>{this.props.name}</h1>
        <p>{this.props.role}</p>
        <p>{this.props.email} | {this.props.phone}</p>
      </div>
    );
  }
}
export default Header;
