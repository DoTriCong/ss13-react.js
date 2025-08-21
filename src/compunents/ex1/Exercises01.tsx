import { Component } from 'react';
interface ICounterTsProps {
    name: string;
}
interface ICounterTsState {
  name: string;
}
export default class Exercises01 extends Component<ICounterTsState,ICounterTsProps> {
   constructor(props:ICounterTsProps){
    super(props);
    this.state={
        name: `Do Tri Cong`
    }
   }
  render() {
    return (
      <div>
        <h1> {this.state.name}</h1>
      </div>
    );
  }
}

