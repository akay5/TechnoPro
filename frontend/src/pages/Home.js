import React from 'react'
import CategoryList from '../components/CategoryList'
import BannerProduct from '../components/BannerProduct'
import HorizontalCardProduct from '../components/HorizontalCardProduct'
import VerticalCardProduct from '../components/VerticalCardProduct'

const Home = () => {
  return (
    <div>
      <CategoryList/>
      <BannerProduct/>
      <HorizontalCardProduct category={"airpodes"} heading={"Top's Airpodes"}/>
      <HorizontalCardProduct category={"earphones"} heading={"Wired Earphones"}/>
      <HorizontalCardProduct category={"camera"} heading={"Camera & Photography"}/>

      <VerticalCardProduct category={"mobiles"} heading={"Mobile Phones"}/>
      <VerticalCardProduct category={"mouse"} heading={"Mouses"}/>
      <VerticalCardProduct category={"televisions"} heading={"TV"}/>
      <VerticalCardProduct category={"printers"} heading={"Printers"}/>
      <VerticalCardProduct category={"processor"} heading={"Processors"}/>
      <VerticalCardProduct category={"refrigerator"} heading={"Refrigerator"}/>
      <VerticalCardProduct category={"speakers"} heading={"Bluetooth Speaker phones"}/>
      <VerticalCardProduct category={"trimmers"} heading={"Trimmers"}/>
      <VerticalCardProduct category={"watches"} heading={"Popular Watches"}/>
    </div>
  )
}



export default Home