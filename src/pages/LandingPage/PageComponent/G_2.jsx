import React from 'react'
import G2 from '../../../assets/GG 2.png'

const  G_2 = ({requestData}) => {

    const data = requestData.Distribution
  return (
    <div><div className='distribution-container_G_2'>
    <div className="distribution-left_G_2">
      <p>Cost of Door and Windows : {data.Door_Window.toLocaleString('en-IN')+' INR'} </p>  
      <p>Cost of RCC except Roofing : {data.RCC.toLocaleString('en-IN')+' INR'}</p>
      <p className='Fault_2'>Cost of Foundaion and Plinth : {data.Foundation_plinth.toLocaleString('en-IN')+' INR'}</p>

    </div>
    <div className="distribution-mid_G_2">
      <img src={G2} className='hpuse img' alt="" />
    </div>
    <div className="distribution-right_G_2">
      
      <p>Cost of RCC Roofing and Terracing : {data.Roofing.toLocaleString('en-IN')+" INR"} </p>
      <p>Cost of Brick Work from Plinth to Roof : {data.BrickWork.toLocaleString('en-IN')+' INR'}</p>
      <p>Cost of Plastering and Finishing : {data.Plastering.toLocaleString('en-IN')+' INR'}</p>
      <p>Cost of Flooring : {data.Flooring.toLocaleString('en-IN')+' INR'}</p>

    </div>
    

</div></div>
  )
}

export default G_2