import { Component } from 'react';
import ChildComponent from './ChildComponent';

export default class ParentComponent extends Component {
  state = {
    product: {
      id: 1,
      name: 'Bưởi ba roi',
      price: '12.000 đ',
      quantity: 6,
    },
  };

  render() {
    return (
      <div>
        <h2>Component Cha</h2>
        <ChildComponent product={this.state.product} />
      </div>
    );
  } 
}
