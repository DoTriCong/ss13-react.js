import { Component } from 'react'
interface ICounterTsState {
    id: number;
    name: string;
    date: string;
    address:string;
}
export default class Exercise02 extends Component<{},ICounterTsState> {
  constructor (props:{}){
    super(props);
    this.state={
        id: 1,
        name: `Do Tri Cong`,
        date: "05/05/2006",
        address:"Dan Phuong, Ha Noi"
    }

  }
  render() {
    return (
      <div>
        <h1>Thong tin ca nhan</h1>
        <p>Id:{this.state.id}</p>
        <p>ten:{this.state.date}</p>
        <p>Ngay sinh:{this.state.name}</p>
        <p>Dia chi:{this.state.address}</p>
      </div>
    )
  }
}
